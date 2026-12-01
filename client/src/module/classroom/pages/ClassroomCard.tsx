import {
    FiBookOpen,
    FiCalendar,
    FiHash,
    FiLayers,
    FiUser
} from "react-icons/fi";
import type { 
    ClassroomRecord 
} from "../../classroom/types/classroom.types";
import "../styles/ClassroomCard.css";


function displayValue(value: string | number | null | undefined) {
    if (value === null || value === undefined) return "—";
    const text = String(value).trim();
    return text === "" ? "—" : text;
}

export function ClassroomCard({ classroom, onClick }: { 
    classroom: ClassroomRecord
    onClick: (event: React.MouseEvent<HTMLElement>) => void
}) {

    return (
        <article 
            className="classroom-card" 
            id={String(classroom.id)}
            onClick={onClick}
        >
            <div className="classroom-card-header">
                <span className="classroom-card-icon" aria-hidden="true">
                    <FiBookOpen />
                </span>
                <div className="classroom-card-heading min-w-0">
                    <h3 className="classroom-card-title">
                        {displayValue(classroom.section)}
                    </h3>
                    <p className="classroom-card-subtitle">Classroom #{classroom.id}</p>
                </div>
            </div>

            <dl className="classroom-card-details">
                <div className="classroom-card-detail">
                    <dt><FiLayers aria-hidden="true" /> Section</dt>
                    <dd>{displayValue(classroom.section)}</dd>
                </div>
                <div className="classroom-card-detail">
                    <dt><FiHash aria-hidden="true" /> Grade Level</dt>
                    <dd>{displayValue(classroom.gradeLevel)}</dd>
                </div>
                <div className="classroom-card-detail">
                    <dt><FiCalendar aria-hidden="true" /> Academic Year</dt>
                    <dd>{displayValue(classroom.academicYear)}</dd>
                </div>
                <div className="classroom-card-detail">
                    <dt><FiCalendar aria-hidden="true" /> Semester</dt>
                    <dd>{displayValue(classroom.semester)}</dd>
                </div>
                <div className="classroom-card-detail">
                    <dt><FiUser aria-hidden="true" /> Teacher</dt>
                    <dd>{displayValue(classroom.teacherId)}</dd>
                </div>
            </dl>

            {classroom.description && (
                <div className="classroom-card-description">
                    <span>Description</span>
                    <p>{classroom.description}</p>
                </div>
            )}
        </article>
    );
}
