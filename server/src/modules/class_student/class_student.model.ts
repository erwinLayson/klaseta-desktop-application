import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type {
    ClassStudent,
    ClassStudentUpdate,
    PublicClassStudent,
} from "./class_student.types.js";
import ServerError from "../../utils/server-error.js";

/** Raw `class_student` row shape as returned by MySQL, using snake_case columns. */
type ClassStudentRowPacket = RowDataPacket & {
    id: number;
    student_id: number;
    class_id: number;
    school_year: string | null;
};

/** Maps a raw database row to the camelCase `PublicClassStudent` shape. */
const toPublicClassStudent = (row: ClassStudentRowPacket): PublicClassStudent => ({
    id: row.id,
    studentId: row.student_id,
    classId: row.class_id,
    schoolYear: row.school_year,
});

const updateColumnMap: Record<keyof ClassStudentUpdate, string> = {
    studentId: "student_id",
    classId: "class_id",
    schoolYear: "school_year",
};

/** Data-access layer for the `class_student` table; each instance works on one pooled connection. */
class ClassStudents {
    /** @param connection - Connection borrowed from the pool for this unit of work. */
    constructor(private connection: PoolConnection) { }

    /**
     * Enrolls a student in a classroom.
     * @param enrollment - Student id, class id, and optional school year.
     * @returns The generated enrollment id.
     */
    async createClassStudent(enrollment: ClassStudent): Promise<number> {
        try {
            const { studentId, classId, schoolYear } = enrollment;
            const query = `
                INSERT INTO class_student (student_id, class_id, school_year)
                VALUES (?, ?, ?)
            `;
            const [result] = await this.connection.execute<ResultSetHeader>(query, [
                studentId,
                classId,
                schoolYear ?? null,
            ]);
            return result.insertId;
        } catch (err: any) {
            throw new ServerError(err, "Internal Server Error");
        }
    }

    /** Returns all class-student enrollments, ordered by id. */
    async findAll(): Promise<PublicClassStudent[]> {
        try {
            const [rows] = await this.connection.execute<ClassStudentRowPacket[]>(
                `SELECT id, student_id, class_id, school_year FROM class_student ORDER BY id`
            );
            return rows.map(toPublicClassStudent);
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds an enrollment record by primary key.
     * @returns The enrollment record, or `null` when not found.
     */
    async findById(id: number): Promise<PublicClassStudent | null> {
        try {
            const [rows] = await this.connection.execute<ClassStudentRowPacket[]>(
                `SELECT id, student_id, class_id, school_year FROM class_student WHERE id = ?`,
                [id]
            );
            const row = rows[0];
            return row ? toPublicClassStudent(row) : null;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds all student enrollments belonging to a classroom.
     * @returns Array of enrollment records for the class.
     */
    async findByClassId(classId: number): Promise<PublicClassStudent[]> {
        try {
            const [rows] = await this.connection.execute<ClassStudentRowPacket[]>(
                `SELECT id, student_id, class_id, school_year FROM class_student WHERE class_id = ? ORDER BY id`,
                [classId]
            );
            return rows.map(toPublicClassStudent);
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds all classroom enrollments for a student.
     * @returns Array of enrollment records for the student.
     */
    async findByStudentId(studentId: number): Promise<PublicClassStudent[]> {
        try {
            const [rows] = await this.connection.execute<ClassStudentRowPacket[]>(
                `SELECT id, student_id, class_id, school_year FROM class_student WHERE student_id = ? ORDER BY id`,
                [studentId]
            );
            return rows.map(toPublicClassStudent);
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Finds a specific enrollment by student id and class id.
     * @returns The enrollment record, or `null` when not found.
     */
    async findByStudentAndClass(
        studentId: number,
        classId: number
    ): Promise<PublicClassStudent | null> {
        try {
            const [rows] = await this.connection.execute<ClassStudentRowPacket[]>(
                `SELECT id, student_id, class_id, school_year FROM class_student WHERE student_id = ? AND class_id = ?`,
                [studentId, classId]
            );
            const row = rows[0];
            return row ? toPublicClassStudent(row) : null;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Updates only the provided fields of a class_student row.
     * @returns `true` when at least one row was affected.
     */
    async updateById(id: number, changes: ClassStudentUpdate): Promise<boolean> {
        try {
            const sets: string[] = [];
            const values: (number | string | null)[] = [];

            for (const [key, value] of Object.entries(changes)) {
                const column = updateColumnMap[key as keyof ClassStudentUpdate];
                if (column && value !== undefined) {
                    sets.push(`${column} = ?`);
                    values.push(value);
                }
            }

            if (sets.length === 0) {
                return false;
            }

            const query = `UPDATE class_student SET ${sets.join(", ")} WHERE id = ?`;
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
                `DELETE FROM class_student WHERE id = ?`,
                [id]
            );
            return result.affectedRows > 0;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }

    /**
     * Removes a student from a classroom by student id and class id.
     * @returns `true` when a row was removed.
     */
    async deleteByStudentAndClass(studentId: number, classId: number): Promise<boolean> {
        try {
            const [result] = await this.connection.execute<ResultSetHeader>(
                `DELETE FROM class_student WHERE student_id = ? AND class_id = ?`,
                [studentId, classId]
            );
            return result.affectedRows > 0;
        } catch (err: any) {
            throw new ServerError(err);
        }
    }
}

export default ClassStudents;
