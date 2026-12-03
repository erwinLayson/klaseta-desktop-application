import { useState } from "react";
import {
    FiInbox,
} from "react-icons/fi";
import { Modal } from "../../../components/Modal";
import "../../../utils/styles/ButtonSpinner.css";

// *! Classroom Module
import {
    ClassroomService,
    ClassroomList
} from "../../classroom/service";
import { ClassroomCard } from "../../classroom/pages/ClassroomCard"
import { ClassroomDetails } from "../../classroom/pages/ClassroomDetails"

export function ClassesHistoryPages() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    function closeModal() {
        setIsModalOpen(false)
    }

    // *!Classroom List Properties
    const {
        classrooms: classroomList,
        loading: isClassroomListLoading,
        fetchClassroomsList: ReFetchClassroomList,
        classroomDetails,
        setClassroomDetails
    } = ClassroomList();

    // *!Create Classroom properties
    const {
        handleCreateClassroomSubmit,
        loading: isCreatingClassroom
    } = ClassroomService(() => {
        closeModal()
        ReFetchClassroomList()
    })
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

            {!classroomDetails && (
                <div className="dashboard-card">
                    <div className="classroom-section-header">
                        <div>
                            <h2 className="dashboard-card-title">Classroom Records</h2>
                            <p className="dashboard-card-muted mt-1">
                                Your assigned classrooms and session history will appear here.
                            </p>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => setIsModalOpen(prev => !prev)}
                            >
                                + Create Classroom
                            </button>
                        </div>
                    </div>

                    {isClassroomListLoading && (
                        <div className="classroom-grid" aria-busy="true" aria-label="Loading classrooms">
                            {[0, 1, 2].map(index => (
                                <div key={index} className="classroom-card classroom-card--skeleton" aria-hidden="true">
                                    <div className="skeleton skeleton--header" />
                                    <div className="skeleton skeleton--line" />
                                    <div className="skeleton skeleton--line" />
                                    <div className="skeleton skeleton--line skeleton--short" />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Render classroom list or empty state */}
                    {!isClassroomListLoading && (
                        classroomList.length > 0 ? (
                            <div className="classroom-grid">
                                {classroomList.map(classroom => (
                                    <ClassroomCard
                                        key={classroom.id}
                                        classroom={classroom}
                                        onClick={() => setClassroomDetails(classroom)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="classroom-empty">
                                <span className="classroom-empty-icon" aria-hidden="true"><FiInbox /></span>
                                <p className="classroom-empty-title">No classrooms yet</p>
                                <p className="classroom-empty-text">
                                    Create your first classroom to see its details here.
                                </p>
                            </div>
                        )
                    )}
                </div>
            )}

            {/* Render the selected classroom details */}
            {classroomDetails && (
                <ClassroomDetails
                    classroom={classroomDetails}
                    onBack={() => setClassroomDetails(null)}
                />
            )}

            {/* Create Class modal */}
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
                            <label className="modal-form-label" htmlFor="section">Class Section</label>
                            <input className="modal-form-control" type="text" name="section" id="section" placeholder="Class section" required />
                        </div>

                        <div className="modal-form-field">
                            <label className="modal-form-label" htmlFor="gradeLevel">Grade Level</label>
                            <input className="modal-form-control" type="text" name="gradeLevel" id="gradeLevel" placeholder="Grade level" required />
                        </div>

                        <div className="modal-form-field sm:col-span-2">
                            <label className="modal-form-label" htmlFor="description">
                                Description (Optional)
                            </label>
                            <textarea className="modal-form-control modal-form-control--textarea" name="description" placeholder="Description" id="description" />
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
