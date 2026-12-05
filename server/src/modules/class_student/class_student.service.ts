import type { Pool, PoolConnection } from "mysql2/promise";
import { pool } from "../../database/database.conn.js";
import HttpError from "../../utils/http-error.js";
import RequestError from "../../utils/request-error.js";
import ServerError from "../../utils/server-error.js";
import ClassStudents from "./class_student.model.js";
import Students from "../students/students.model.js";
import Classrooms from "../classroom/classrooms.model.js";
import type {
    ClassStudent,
    ClassStudentUpdate,
    PublicClassStudent,
} from "./class_student.types.js";

/** Business logic for class-student enrollments: validation, existence, and uniqueness checks. */
class ClassStudentService {
    /** @param dbPool - Pool used to borrow a connection for each operation. */
    constructor(private dbPool: Pool) { }

    /**
     * Runs a callback with ClassStudents, Students, and Classrooms models on one connection.
     * @param callback - Work to perform with the models.
     */
    private async withModels<T>(
        callback: (
            classStudents: ClassStudents,
            students: Students,
            classrooms: Classrooms
        ) => Promise<T>
    ): Promise<T> {
        const connection = await this.dbPool.getConnection();
        try {
            return await callback(
                new ClassStudents(connection),
                new Students(connection),
                new Classrooms(connection)
            );
        } finally {
            connection.release();
        }
    }

    private async withTransaction<T>(callback: (class_student: ClassStudents) => Promise<T>, existingConnection?: PoolConnection): Promise<T> {
        const connection = existingConnection ?? await this.dbPool.getConnection();
        const ownConnection = !existingConnection;

        try {
            if (ownConnection) {
                await connection.beginTransaction();
            }
            const result = await callback(new ClassStudents(connection))
            if (ownConnection) {
                await connection.commit();
            }
            return result
        } catch (err) {
            if (ownConnection) {
                await connection.rollback()
            }

            throw err
        } finally {
            if (ownConnection) {
                connection.release();
            }
        }
    }

    /** Rejects ids that are not positive integers. */
    private validateId(id: number, label: string = "enrollment id"): void {
        if (!Number.isInteger(id) || id <= 0) {
            throw new RequestError(`Invalid ${label}`);
        }
    }

    /** Ensures an optional string field is a string, `null`, or undefined. */
    private validateOptionalString(value: unknown, fieldName: string): void {
        if (value !== undefined && value !== null && typeof value !== "string") {
            throw new RequestError(`${fieldName} must be a string or null`);
        }
    }

    /** Validates the payload for creating a class-student enrollment. */
    private validateCreate(enrollment: ClassStudent): void {
        if (!enrollment) {
            throw new RequestError("studentId and classId are required");
        }
        this.validateId(enrollment.studentId, "student id");
        this.validateId(enrollment.classId, "class id");
        this.validateOptionalString(enrollment.schoolYear, "schoolYear");
    }

    /** Validates the payload for updating a class-student enrollment. */
    private validateUpdate(changes: ClassStudentUpdate): void {
        if (!changes) {
            throw new RequestError("Bad request");
        }
        if (changes.studentId !== undefined) {
            this.validateId(changes.studentId, "student id");
        }
        if (changes.classId !== undefined) {
            this.validateId(changes.classId, "class id");
        }
        this.validateOptionalString(changes.schoolYear, "schoolYear");
    }

    /**
     * Enrolls a student in a classroom after verifying both exist and no duplicate exists.
     * @returns The created enrollment record.
     */
    async create(enrollment: ClassStudent, connection?: PoolConnection): Promise<PublicClassStudent> {
        this.validateCreate(enrollment);

        return this.withTransaction(async (classStudents) => {

            const id = await classStudents.createClassStudent(enrollment);
            const created = await classStudents.findById(id);
            if (!created) {
                throw new ServerError(
                    new Error(`ClassStudent ${id} was not found after insert`),
                    "Failed to retrieve the created enrollment"
                );
            }
            return created;
        }, connection);
    }

    /** Lists all class-student enrollments. */
    async findAll(): Promise<PublicClassStudent[]> {
        return this.withModels((classStudents) => classStudents.findAll());
    }

    /**
     * Retrieves an enrollment by primary key.
     * @throws HttpError 404 when the enrollment does not exist.
     */
    async findById(id: number): Promise<PublicClassStudent> {
        this.validateId(id);
        const enrollment = await this.withModels((classStudents) => classStudents.findById(id));
        if (!enrollment) {
            throw new HttpError(404, "Enrollment not found");
        }
        return enrollment;
    }

    /** Lists all enrollments for a specific classroom. */
    async findByClassId(classId: number): Promise<PublicClassStudent[]> {
        this.validateId(classId, "class id");
        return this.withModels((classStudents) => classStudents.findByClassId(classId));
    }

    /** Lists all enrollments for a specific student. */
    async findByStudentId(studentId: number): Promise<PublicClassStudent[]> {
        this.validateId(studentId, "student id");
        return this.withModels((classStudents) => classStudents.findByStudentId(studentId));
    }

    /**
     * Applies validated updates to an existing enrollment record.
     * @returns The updated enrollment record.
     */
    async update(id: number, changes: ClassStudentUpdate): Promise<PublicClassStudent> {
        this.validateId(id);
        this.validateUpdate(changes);

        return this.withModels(async (classStudents, students, classrooms) => {
            const existing = await classStudents.findById(id);
            if (!existing) {
                throw new HttpError(404, "Enrollment not found");
            }

            const nextStudentId = changes.studentId ?? existing.studentId;
            const nextClassId = changes.classId ?? existing.classId;

            if (changes.studentId !== undefined && changes.studentId !== existing.studentId) {
                if (!(await students.findById(changes.studentId))) {
                    throw new HttpError(404, "Student not found");
                }
            }

            if (changes.classId !== undefined && changes.classId !== existing.classId) {
                if (!(await classrooms.findById(changes.classId))) {
                    throw new HttpError(404, "Classroom not found");
                }
            }

            if (nextStudentId !== existing.studentId || nextClassId !== existing.classId) {
                const duplicate = await classStudents.findByStudentAndClass(nextStudentId, nextClassId);
                if (duplicate && duplicate.id !== id) {
                    throw new HttpError(409, "Student is already enrolled in this classroom");
                }
            }

            await classStudents.updateById(id, changes);
            const updated = await classStudents.findById(id);
            if (!updated) {
                throw new ServerError(
                    new Error(`ClassStudent ${id} was not found after update`),
                    "Failed to retrieve the updated enrollment"
                );
            }
            return updated;
        });
    }

    /** Removes an enrollment by id, throwing 404 when it does not exist. */
    async remove(id: number): Promise<void> {
        this.validateId(id);

        await this.withModels(async (classStudents) => {
            if (!(await classStudents.findById(id))) {
                throw new HttpError(404, "Enrollment not found");
            }
            await classStudents.deleteById(id);
        });
    }

    /** Unenrolls a student from a classroom by student id and class id. */
    async removeByStudentAndClass(studentId: number, classId: number): Promise<void> {
        this.validateId(studentId, "student id");
        this.validateId(classId, "class id");

        await this.withModels(async (classStudents) => {
            if (!(await classStudents.findByStudentAndClass(studentId, classId))) {
                throw new HttpError(404, "Enrollment not found");
            }
            await classStudents.deleteByStudentAndClass(studentId, classId);
        });
    }
}

/** Shared service instance bound to the application connection pool. */
const classStudentService = new ClassStudentService(pool);
export default classStudentService;
