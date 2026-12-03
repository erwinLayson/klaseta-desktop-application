import type { PublicStudent } from "../types/student";
import "../styles/StudentListTable.css";

type StudentListTableProps = {
    students: PublicStudent[] | null;
    isLoading: boolean;
};

function formatStudentName(student: PublicStudent): string {
    return [student.lastname, student.firstname, student.middlename]
        .map((part) => part?.trim())
        .filter(Boolean)
        .join(" ");
}

function displayField(value: string | null | undefined): string {
    if (!value) return "—";
    const trimmed = value.trim();
    return trimmed === "" ? "—" : trimmed;
}

export function StudentListTable({ students, isLoading }: StudentListTableProps) {
    if (isLoading) {
        return (
            <div className="student-table-state" role="status" aria-live="polite">
                Loading students...
            </div>
        );
    }

    if (!students || students.length === 0) {
        return (
            <div className="student-table-state">
                No students found.
            </div>
        );
    }

    return (
        <div className="student-table-container">
            <div className="student-table-scroll">
                <table className="student-table">
                    <caption className="sr-only">Classroom student list</caption>
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Name</th>
                            <th scope="col">LRN</th>
                            <th scope="col">Grade Level</th>
                            <th scope="col">Section</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student.id}>
                                <td className="student-table-muted">#{student.id}</td>
                                <td className="student-table-name">
                                    {formatStudentName(student) || "—"}
                                </td>
                                <td className="student-table-muted">
                                    {displayField(student.lrn)}
                                </td>
                                <td>
                                    <span className="student-table-badge">
                                        {displayField(student.gradeLevel)}
                                    </span>
                                </td>
                                <td className="student-table-muted">
                                    {displayField(student.section)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
