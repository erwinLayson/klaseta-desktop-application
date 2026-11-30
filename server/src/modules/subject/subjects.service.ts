import type { Pool } from "mysql2/promise";
import { pool } from "../../database/database.conn.js";
import HttpError from "../../utils/http-error.js";
import RequestError from "../../utils/request-error.js";
import ServerError from "../../utils/server-error.js";
import type { PublicSubject, Subject, SubjectUpdate } from "./subjects.types.js";
import Subjects from "./subjects.model.js";
import { isNonEmptyString } from "../../helper/isNonEmptyString.js";

/** Business logic for subjects: validation and code uniqueness checks. */
class SubjectsService {
    /** @param dbPool - Pool used to borrow a connection for each operation. */
    constructor(private dbPool: Pool) { }

    /**
     * Runs a callback with the Subjects model on one connection, then releases it.
     * @param callback - Work to perform with the model.
     */
    private async withModel<T>(callback: (subjects: Subjects) => Promise<T>): Promise<T> {
        const connection = await this.dbPool.getConnection();
        try {
            return await callback(new Subjects(connection));
        } finally {
            connection.release();
        }
    }

    /** Rejects ids that are not positive integers. */
    private validateId(id: number, label: string = "subject id"): void {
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

    /** Ensures optional units is a finite non-negative number, `null`, or undefined. */
    private validateOptionalUnits(units: number | null | undefined): void {
        if (units !== undefined && units !== null && (typeof units !== "number" || !Number.isFinite(units) || units < 0)) {
            throw new RequestError("units must be a non-negative number or null");
        }
    }

    /** Validates the payload for creating a subject. */
    private validateCreate(subject: Subject): void {
        if (!subject || !isNonEmptyString(subject.name) || !isNonEmptyString(subject.code)) {
            throw new RequestError("name and code are required");
        }
        this.validateOptionalString(subject.description, "description");
        this.validateOptionalUnits(subject.units);
    }

    /** Validates the payload for updating a subject. */
    private validateUpdate(changes: SubjectUpdate): void {
        if (!changes) {
            throw new RequestError("Bad request");
        }
        if (changes.name !== undefined && !isNonEmptyString(changes.name)) {
            throw new RequestError("name must be a non-empty string");
        }
        if (changes.code !== undefined && !isNonEmptyString(changes.code)) {
            throw new RequestError("code must be a non-empty string");
        }
        this.validateOptionalString(changes.description, "description");
        this.validateOptionalUnits(changes.units);
    }

    /**
     * Creates a new subject after verifying code uniqueness.
     * @returns The created subject.
     */
    async create(subject: Subject): Promise<PublicSubject> {
        this.validateCreate(subject);

        return this.withModel(async (subjects) => {
            if (await subjects.findByCode(subject.code)) {
                throw new HttpError(409, "A subject with this code already exists");
            }

            const id = await subjects.createSubject(subject);
            const created = await subjects.findById(id);
            if (!created) {
                throw new ServerError(new Error(`Subject ${id} was not found after insert`), "Failed to retrieve the created subject");
            }
            return created;
        });
    }

    /** Lists all subjects. */
    async findAll(): Promise<PublicSubject[]> {
        return this.withModel((subjects) => subjects.findAll());
    }

    /**
     * Retrieves a subject by primary key.
     * @throws HttpError 404 when the subject does not exist.
     */
    async findById(id: number): Promise<PublicSubject> {
        this.validateId(id);
        const subject = await this.withModel((subjects) => subjects.findById(id));
        if (!subject) {
            throw new HttpError(404, "Subject not found");
        }
        return subject;
    }

    /**
     * Retrieves a subject by its unique code.
     * @throws HttpError 404 when no subject matches the code.
     */
    async findByCode(code: string): Promise<PublicSubject> {
        if (!isNonEmptyString(code)) {
            throw new RequestError("Invalid subject code");
        }
        const subject = await this.withModel((subjects) => subjects.findByCode(code));
        if (!subject) {
            throw new HttpError(404, "Subject not found");
        }
        return subject;
    }

    /**
     * Applies validated updates to an existing subject.
     * @returns The updated subject.
     */
    async update(id: number, changes: SubjectUpdate): Promise<PublicSubject> {
        this.validateId(id);
        this.validateUpdate(changes);

        return this.withModel(async (subjects) => {
            const existing = await subjects.findById(id);
            if (!existing) {
                throw new HttpError(404, "Subject not found");
            }

            if (changes.code !== undefined && changes.code !== existing.code) {
                const duplicate = await subjects.findByCode(changes.code);
                if (duplicate && duplicate.id !== id) {
                    throw new HttpError(409, "A subject with this code already exists");
                }
            }

            await subjects.updateById(id, changes);
            const updated = await subjects.findById(id);
            if (!updated) {
                throw new ServerError(new Error(`Subject ${id} was not found after update`), "Failed to retrieve the updated subject");
            }
            return updated;
        });
    }

    /** Removes a subject by id, throwing 404 when it does not exist. */
    async remove(id: number): Promise<void> {
        this.validateId(id);

        await this.withModel(async (subjects) => {
            if (!(await subjects.findById(id))) {
                throw new HttpError(404, "Subject not found");
            }
            await subjects.deleteById(id);
        });
    }
}

/** Shared service instance bound to the application connection pool. */
const subjectsService = new SubjectsService(pool);
export default subjectsService;
