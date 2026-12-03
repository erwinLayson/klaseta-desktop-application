import { Modal } from "../../../components/Modal"
import { addStudentService } from "../service/addStudent.service";

interface AddStudentModal {
    isModalOpen: boolean,
    setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export default function AddStudentModal({
    setIsModalOpen,
    isModalOpen
}: AddStudentModal) {
    const {
        isLoading: isCreatingStudent,
        handleCreateStudent
    } = addStudentService();

    const closeModal = () => {
        setIsModalOpen(false);
    }

    return <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Add new student"
        key={'add-student-modal'}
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
                    form="add-student-form"
                    className="btn btn-primary"
                    disabled={isCreatingStudent}
                >
                    {isCreatingStudent ? (
                        <>
                            <span className="button-spinner" aria-hidden="true" />
                            <span>Adding...</span>
                        </>
                    ) : (
                        <span>Add Student</span>
                    )}
                </button>
            </div>
        }
    >
        <form
            id="add-student-form"
            className="modal-form"
            onSubmit={handleCreateStudent}
        >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-username">Username</label>
                    <input className="modal-form-control" type="text" name="username" id="student-username" placeholder="Username" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-email">Email</label>
                    <input className="modal-form-control" type="email" name="email" id="student-email" placeholder="Email address" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-firstName">First Name</label>
                    <input className="modal-form-control" type="text" name="firstName" id="student-firstName" placeholder="First name" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-middleName">Middle Name</label>
                    <input className="modal-form-control" type="text" name="middleName" id="student-middleName" placeholder="Middle name" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-lastName">Last Name</label>
                    <input className="modal-form-control" type="text" name="lastName" id="student-lastName" placeholder="Last name" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-lrn">LRN</label>
                    <input className="modal-form-control" type="text" name="lrn" id="student-lrn" placeholder="Learner reference number" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-gradeLevel">Grade Level (Optional)</label>
                    <input className="modal-form-control" type="text" name="gradeLevel" id="student-gradeLevel" placeholder="Grade level" />
                </div>

                <div className="modal-form-field">
                    <label className="modal-form-label" htmlFor="student-section">Section (Optional)</label>
                    <input className="modal-form-control" type="text" name="section" id="student-section" placeholder="Section" />
                </div>
            </div>
        </form>
    </Modal>
}