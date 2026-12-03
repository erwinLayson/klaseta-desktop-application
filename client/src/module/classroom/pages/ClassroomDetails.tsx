import {
    FiArrowLeft,
    FiBookOpen,
    FiCalendar,
    FiEdit,
    FiHash,
    FiLayers,
    FiUser,
    FiUserPlus
} from "react-icons/fi";
import type { ClassroomRecord } from "../types/classroom.types";
import "../styles/ClassroomDetails.css";
import { Modal } from "../../../components/Modal";
import { useState } from "react";

function displayValue(value: string | number | null | undefined) {
    if (value === null || value === undefined) return "—";
    const text = String(value).trim();
    return text === "" ? "—" : text;
}

type ClassroomTab = "class-list" | "attendance" | "gradebook";

const CLASSROOM_TABS: { id: ClassroomTab; label: string }[] = [
    { id: "class-list", label: "Class List" },
    { id: "attendance", label: "Attendance" },
    { id: "gradebook", label: "Gradebook" },
];

export function ClassroomDetails({ classroom, onBack }: {
    classroom: ClassroomRecord
    onBack: () => void
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCreatingStudent] = useState(false);
    const [activeTab, setActiveTab] = useState<ClassroomTab>("class-list");

    const closeModal = () => {
        setIsModalOpen(false);
    }

    return (
        <section className="classroom-details" aria-label="Selected classroom details">
            <div className="classroom-details-header">
                <div className="classroom-details-heading min-w-0">
                    <span className="classroom-details-icon" aria-hidden="true">
                        <FiBookOpen />
                    </span>
                    <div className="min-w-0">
                        <h3 className="classroom-details-title">
                            {displayValue(classroom.section)}
                        </h3>
                        <p className="classroom-details-subtitle">
                            Classroom #{classroom.id}
                        </p>
                    </div>
                </div>
                <button
                    type="button"
                    className="btn btn-secondary classroom-details-back"
                    onClick={onBack}
                >
                    <FiArrowLeft aria-hidden="true" />
                    <span>Back to classrooms</span>
                </button>
            </div>

            <dl className="classroom-details-grid">
                <div className="classroom-details-item">
                    <dt><FiLayers aria-hidden="true" /> Section</dt>
                    <dd>{displayValue(classroom.section)}</dd>
                </div>
                <div className="classroom-details-item">
                    <dt><FiHash aria-hidden="true" /> Grade Level</dt>
                    <dd>{displayValue(classroom.gradeLevel)}</dd>
                </div>
                <div className="classroom-details-item">
                    <dt><FiCalendar aria-hidden="true" /> Academic Year</dt>
                    <dd>{displayValue(classroom.academicYear)}</dd>
                </div>
                <div className="classroom-details-item">
                    <dt><FiCalendar aria-hidden="true" /> Semester</dt>
                    <dd>{displayValue(classroom.semester)}</dd>
                </div>
                <div className="classroom-details-item">
                    <dt><FiUser aria-hidden="true" /> Teacher</dt>
                    <dd>{displayValue(classroom.teacherId)}</dd>
                </div>
            </dl>

            <div className="classroom-details-actions">
                <button
                    type="button"
                    className="btn btn-secondary classroom-details-action"
                >
                    <FiEdit aria-hidden="true" />
                    <span>Update class</span>
                </button>
                <button
                    type="button"
                    className="btn btn-primary classroom-details-action"
                    onClick={() => setIsModalOpen((prev => !prev))}
                >
                    <FiUserPlus aria-hidden="true" />
                    <span>Add student</span>
                </button>
            </div>

            <div
                role="tablist"
                aria-label="Classroom sections"
                className="classroom-segmented-control"
            >
                {CLASSROOM_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`classroom-segment-btn${isActive ? " is-active" : ""}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Add student modal */}
            <Modal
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
                <form id="add-student-form" className="modal-form">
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
        </section>
    );
}
