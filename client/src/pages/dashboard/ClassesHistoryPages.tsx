import { useState } from "react";
import { Modal } from "../../components/Modal";
import { ClassroomService } from "../../services/classroom.service";
import "../../styles/ButtonSpinner.css";

export function ClassesHistoryPages() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const {
        handleCreateClassroomSubmit,
        loading: isCreatingClassroom
    } = ClassroomService(() => setIsModalOpen(false))

    function closeModal() {
        setIsModalOpen(false)
    }

    return (
        <div className="dashboard-page">
            <div className="dashboard-page-header">
                <div>
                    <h1 className="dashboard-page-title">Classes &amp; History</h1>
                    <p className="dashboard-page-subtitle">
                        Review your active classrooms and past term records.
                    </p>
                </div>
            </div>

            <div className="dashboard-card">
                <h2 className="dashboard-card-title">Classroom Records</h2>
                <p className="dashboard-card-muted mt-1">
                    Your assigned classrooms and session history will appear here.
                </p>

                <button
                    type="button"
                    className="btn btn-primary mt-4"
                    onClick={() => setIsModalOpen(prev => !prev)}
                >
                    + Create Classroom
                </button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title="Create Classroom"
                description="Fill in the classroom details to get started."
                size="md"
                footer={
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={closeModal}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            form="create-classroom-form"
                            className="btn btn-primary"
                            disabled={isCreatingClassroom}
                        >
                            {isCreatingClassroom ? (
                                <>
                                    <span className="button-spinner" aria-hidden="true" />
                                    <span>Creating...</span>
                                </>
                            ) : (
                                <span>Create Classroom</span>
                            )}
                        </button>
                    </div>
                }
            >
                <form
                    id="create-classroom-form"
                    className="modal-form"
                    onSubmit={handleCreateClassroomSubmit}
                >
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div className="modal-form-field">
                            <label className="modal-form-label" htmlFor="name">Class Name</label>
                            <input className="modal-form-control" type="text" name="name" id="name" placeholder="Class name" required />
                        </div>

                        <div className="modal-form-field">
                            <label className="modal-form-label" htmlFor="code">Class Code</label>
                            <input className="modal-form-control" type="text" name="code" id="code" placeholder="Class code" spellCheck={false} required />
                        </div>

                        <div className="modal-form-field">
                            <label className="modal-form-label" htmlFor="section">Class Section</label>
                            <input className="modal-form-control" type="text" name="section" id="section" placeholder="Class section" required />
                        </div>

                        <div className="modal-form-field">
                            <label className="modal-form-label" htmlFor="gradeLevel">Grade Level</label>
                            <input className="modal-form-control" type="text" name="gradeLevel" id="gradeLevel" placeholder="Grade level" required />
                        </div>

                        <div className="modal-form-field sm:col-span-2">
                            <label className="modal-form-label" htmlFor="description">Description</label>
                            <textarea className="modal-form-control modal-form-control--textarea" name="description" placeholder="Description" id="description" required />
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
