import type { Pool } from "mysql2/promise";
import { pool } from "../../database/database.conn.js";
import HttpError from "../../utils/http-error.js";
import RequestError from "../../utils/request-error.js";
import ServerError from "../../utils/server-error.js";
import type { Classroom, ClassroomUpdate, PublicClassroom } from "./classrooms.stypes.js";
import Classrooms from "./classrooms.model.js";
import TeacherService from "../teachers/teachers.service.js";
import { isNonEmptyString } from "../../helper/isNonEmptyString.js";

/** Business logic for classrooms: validation, code uniqueness, and teacher link checks. */
class ClassroomsService {
    /** @param dbPool - Pool used to borrow a connection for each operation. */
    constructor(private dbPool: Pool) { }

    /**
     * Runs a callback with Classrooms and Teachers models on one connection, then releases it.
     * @param callback - Work to perform with the models.
     */
    private async withModels<T>(callback: (classrooms: Classrooms) => Promise<T>): Promise<T> {
        const connection = await this.dbPool.getConnection();
        try {
            return await callback(new Classrooms(connection));
        } finally {
            connection.release();
        }
    }

    /** Rejects ids that are not positive integers. */
    private validateId(id: number, label: string = "classroom id"): void {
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

    /** Ensures an optional teacherId is a positive integer, `null`, or undefined. */
    private validateOptionalTeacherId(teacherId: number | null | undefined): void {
        if (teacherId !== undefined && teacherId !== null) {
            this.validateId(teacherId, "teacher id");
        }
    }

    /** Validates the payload for creating a classroom. */
    private validateCreate(classroom: Classroom): void {
        if (!classroom || !isNonEmptyString(classroom.section)) {
            throw new RequestError("section is required");
        }
        this.validateOptionalString(classroom.section, "section");
        this.validateOptionalString(classroom.gradeLevel, "gradeLevel");
        this.validateOptionalString(classroom.description, "description");
        this.validateOptionalString(classroom.academicYear, "academicYear");
        this.validateOptionalString(classroom.semester, "semester");
        this.validateOptionalTeacherId(classroom.teacherId);
    }

    /** Validates the payload for updating a classroom. */
    private validateUpdate(changes: ClassroomUpdate): void {
        if (!changes) {
            throw new RequestError("Bad request");
        }
        if (changes.section !== undefined && !isNonEmptyString(changes.section)) {
            throw new RequestError("section must be a non-empty string");
        }
        this.validateOptionalString(changes.section, "section");
        this.validateOptionalString(changes.gradeLevel, "gradeLevel");
        this.validateOptionalString(changes.description, "description");
        this.validateOptionalString(changes.academicYear, "academicYear");
        this.validateOptionalString(changes.semester, "semester");
        this.validateOptionalTeacherId(changes.teacherId);
    }

    /**
     * Creates a new classroom after checking code uniqueness and optional teacher existence.
     * @returns The created classroom.
     */
    async create(classroom: Classroom): Promise<PublicClassroom> {
        this.validateCreate(classroom);

        return this.withModels(async (classrooms) => {
            if (isNonEmptyString(classroom.section)) {
                const existing = await classrooms.findBySection(classroom.section);
                if(classroom.gradeLevel === existing?.gradeLevel) {
                    throw new HttpError(409, "A classroom with this section and grade level already exists");
                }
            }


            if (classroom.teacherId != null && !(await TeacherService.findById(classroom.teacherId))) {
                throw new HttpError(404, "Teacher not found");
            }

            const id = await classrooms.createClassroom(classroom);
            const created = await classrooms.findById(id);
            if (!created) {
                throw new ServerError(new Error(`Classroom ${id} was not found after insert`), "Failed to retrieve the created classroom");
            }
            return created;
        });
    }

    /** Lists all classrooms. */
    async findAll(): Promise<PublicClassroom[]> {
        return this.withModels((classrooms) => classrooms.findAll());
    }

    /**
     * Retrieves a classroom by primary key.
     * @throws HttpError 404 when the classroom does not exist.
     */
    async findById(id: number): Promise<PublicClassroom> {
        this.validateId(id);
        const classroom = await this.withModels((classrooms) => classrooms.findById(id));
        if (!classroom) {
            throw new HttpError(404, "Classroom not found");
        }
        return classroom;
    }

    /**
     * Retrieves a classroom by its unique code.
     * @throws HttpError 404 when no classroom matches the code.
     */
    async findBySection(section: string): Promise<PublicClassroom> {
        if (!isNonEmptyString(section)) {
            throw new RequestError("Invalid classroom section");
        }
        const classroom = await this.withModels((classrooms) => classrooms.findBySection(section));
        if (!classroom) {
            throw new HttpError(404, "Classroom not found");
        }
        return classroom;
    }

    /** Lists all classrooms assigned to a specific teacher. */
    async findByTeacherId(teacherId: number): Promise<PublicClassroom[]> {
        this.validateId(teacherId, "teacher id");
        return this.withModels((classrooms) => classrooms.findByTeacherId(teacherId));
    }

    /**
     * Applies validated updates to an existing classroom.
     * @returns The updated classroom.
     */
    async update(id: number, changes: ClassroomUpdate): Promise<PublicClassroom> {
        this.validateId(id);
        this.validateUpdate(changes);

        return this.withModels(async (classrooms) => {
            const existing = await classrooms.findById(id);
            if (!existing) {
                throw new HttpError(404, "Classroom not found");
            }

            if (isNonEmptyString(changes.section) && changes.section !== existing.section) {
                const duplicate = await classrooms.findBySection(changes.section);
                if (duplicate && duplicate.id !== id) {
                    throw new HttpError(409, "A classroom with this section already exists");
                }
            }

            if (changes.teacherId != null && changes.teacherId !== existing.teacherId) {
                if (!(await TeacherService.findById(changes.teacherId))) {
                    throw new HttpError(404, "Teacher not found");
                }
            }

            await classrooms.updateById(id, changes);
            const updated = await classrooms.findById(id);
            if (!updated) {
                throw new ServerError(new Error(`Classroom ${id} was not found after update`), "Failed to retrieve the updated classroom");
            }
            return updated;
        });
    }

    /** Removes a classroom by id, throwing 404 when it does not exist. */
    async remove(id: number): Promise<void> {
        this.validateId(id);

        await this.withModels(async (classrooms) => {
            if (!(await classrooms.findById(id))) {
                throw new HttpError(404, "Classroom not found");
            }
            await classrooms.deleteById(id);
        });
    }
}

/** Shared service instance bound to the application connection pool. */
const classroomsService = new ClassroomsService(pool);
export default classroomsService;
