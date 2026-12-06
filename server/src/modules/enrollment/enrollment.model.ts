import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type {
    Enrollment,
    EnrollmentStatus,
    EnrollmentUpdate,
    PublicEnrollment,
} from "./enrollment.types.js";
import ServerError from "../../utils/server-error.js";

/** Raw `enrollments` row shape as returned by MySQL, using snake_case columns. */
type EnrollmentRowPacket = RowDataPacket & {
    id: number;
    student_id: number;
    academic_year: string;
    grade_level: string | null;
    section: string | null;
    status: EnrollmentStatus;
};

/** Maps a raw database row to the camelCase `PublicEnrollment` shape. */
const toPublicEnrollment = (row: EnrollmentRowPacket): PublicEnrollment => ({
    id: row.id,
    studentId: row.student_id,
    academicYear: row.academic_year,
    gradeLevel: row.grade_level,
    section: row.section,
    status: row.status,
});

const updateColumnMap: Record<keyof EnrollmentUpdate, string> = {
    studentId: "student_id",
    academicYear: "academic_year",
    gradeLevel: "grade_level",
    section: "section",
    status: "status",
};

/** Data-access layer for the `enrollments` table; each instance works on one pooled connection. */
class Enrollments {
    /** @param connection - Connection borrowed from the pool for this unit of work. */
    constructor(private connection: PoolConnection) { }

    /**
     * Enrolls a student for an academic year.
     * @param enrollment - Student id, academic year, and optional placement details.
     * @returns The generated enrollment id.
     */
    async createEnrollment(enrollment: Enrollment): Promise<number> {
        try {
            const { studentId, academicYear, gradeLevel, section, status } = enrollment;
            const query = `
                INSERT INTO enrollments (student_id, academic_year, grade_level, section, status)
                VALUES (?, ?, ?, ?, ?)
            `;
            const [result] = await this.connection.execute<ResultSetHeader>(query, [
                studentId,
                academicYear,
                gradeLevel ?? null,
                section ?? null,
                status ?? "active",
            ]);
            return result.insertId;
        } catch (err: any) {
            throw new ServerError(err, "Internal Server Error");
        }
    }

    /** Returns all enrollments, ordered by id. */
    async findAll(): Promise<PublicEnrollment[]> {
        try {
            const [rows] = await this.connection.execute<EnrollmentRowPacket[]>(
                `SELECT id, student_id, academic_year, grade_level, section, status FROM enrollments ORDER BY id`
            );
            return rows.map(toPublicEnrollment);
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds an enrollment by primary key.
     * @returns The enrollment, or `null` when not found.
     */
    async findById(id: number): Promise<PublicEnrollment | null> {
        try {
            const [rows] = await this.connection.execute<EnrollmentRowPacket[]>(
                `SELECT id, student_id, academic_year, grade_level, section, status FROM enrollments WHERE id = ?`,
                [id]
            );
            const row = rows[0];
            return row ? toPublicEnrollment(row) : null;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds all enrollments for a student.
     * @returns Array of enrollment records for the student.
     */
    async findByStudentId(studentId: number): Promise<PublicEnrollment[]> {
        try {
            const [rows] = await this.connection.execute<EnrollmentRowPacket[]>(
                `SELECT id, student_id, academic_year, grade_level, section, status FROM enrollments WHERE student_id = ? ORDER BY id`,
                [studentId]
            );
            return rows.map(toPublicEnrollment);
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds all enrollments for an academic year.
     * @returns Array of enrollment records for the year.
     */
    async findByAcademicYear(academicYear: string): Promise<PublicEnrollment[]> {
        try {
            const [rows] = await this.connection.execute<EnrollmentRowPacket[]>(
                `SELECT id, student_id, academic_year, grade_level, section, status FROM enrollments WHERE academic_year = ? ORDER BY id`,
                [academicYear]
            );
            return rows.map(toPublicEnrollment);
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds a student's enrollment for a specific academic year.
     * @returns The enrollment, or `null` when not found.
     */
    async findByStudentAndYear(
        studentId: number,
        academicYear: string
    ): Promise<PublicEnrollment | null> {
        try {
            const [rows] = await this.connection.execute<EnrollmentRowPacket[]>(
                `SELECT id, student_id, academic_year, grade_level, section, status FROM enrollments WHERE student_id = ? AND academic_year = ?`,
                [studentId, academicYear]
            );
            const row = rows[0];
            return row ? toPublicEnrollment(row) : null;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Updates only the provided fields of an enrollment row.
     * @returns `true` when at least one row was affected.
     */
    async updateById(id: number, changes: EnrollmentUpdate): Promise<boolean> {
        try {
            const sets: string[] = [];
            const values: (number | string | null)[] = [];

            for (const [key, value] of Object.entries(changes)) {
                const column = updateColumnMap[key as keyof EnrollmentUpdate];
                if (column && value !== undefined) {
                    sets.push(`${column} = ?`);
                    values.push(value);
                }
            }

            if (sets.length === 0) {
                return false;
            }

            const query = `UPDATE enrollments SET ${sets.join(", ")} WHERE id = ?`;
            const [result] = await this.connection.execute<ResultSetHeader>(query, [
                ...values,
                id,
            ]);
            return result.affectedRows > 0;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Deletes an enrollment row by primary key.
     * @returns `true` when a row was removed.
     */
    async deleteById(id: number): Promise<boolean> {
        try {
            const [result] = await this.connection.execute<ResultSetHeader>(
                `DELETE FROM enrollments WHERE id = ?`,
                [id]
            );
            return result.affectedRows > 0;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }
}

export default Enrollments;
