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
import { useState } from "react";
import AddStudentModal from "../../student/pages/AddStudentModal";
import { StudentList } from "../../student/service/studentList.service";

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
    const [activeTab, setActiveTab] = useState<ClassroomTab>("class-list");
    const [isAddStudentModalOpen, setIsAddStudentModalOpen] = useState(false);

    // 

    // *!Student List Properties
    const {
        students: studentList,
        isloading: isStudentListLoading
    } = StudentList()

    if (!isStudentListLoading) {
        console.log(studentList)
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
                    onClick={() => setIsAddStudentModalOpen((prev => !prev))}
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

            {activeTab === "class-list" && (
                <div>
                    {/* Reder if Loading state */}
                    {isStudentListLoading && (
                        <div>Loading...</div>
                    )}

                    {!isStudentListLoading && studentList.length > 0 && (
                        <div>
                            {studentList.map((student) => (
                                <div key={student.id}>
                                    {student.firstname}
                                </div>
                            ))}
                        </div>
                    )}


                    {!isStudentListLoading && studentList.length <= 0 && (
                        <div>
                            <span>No Student</span>
                        </div>
                    )}
                </div>
            )}
            <AddStudentModal
                isModalOpen={isAddStudentModalOpen}
                setIsModalOpen={setIsAddStudentModalOpen}
            />
        </section>
    );
}
