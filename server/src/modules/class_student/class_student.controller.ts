import type { NextFunction, Request, Response } from "express";
import classStudentService from "./class_student.service.js";
import type { ClassStudent, ClassStudentUpdate } from "./class_student.types.js";

/** Converts a route parameter string into a number, or `NaN` when it is missing. */
const parseId = (value: unknown): number =>
    typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;

/** GET / - Responds with all class-student enrollments. */
export const listClassStudents = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const enrollments = await classStudentService.findAll();
        res.status(200).json({ payload: enrollments });
    } catch (error) {
        next(error);
    }
};

/** GET /:id - Responds with a single enrollment by id. */
export const getClassStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const enrollment = await classStudentService.findById(parseId(req.params.id));
        res.status(200).json(enrollment);
    } catch (error) {
        next(error);
    }
};

/** GET /class/:classId - Responds with all enrollments in a classroom. */
export const getClassStudentsByClassId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const enrollments = await classStudentService.findByClassId(parseId(req.params.classId));
        res.status(200).json({ payload: enrollments });
    } catch (error) {
        next(error);
    }
};

/** GET /student/:studentId - Responds with all enrollments for a student. */
export const getClassStudentsByStudentId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const enrollments = await classStudentService.findByStudentId(parseId(req.params.studentId));
        res.status(200).json({ payload: enrollments });
    } catch (error) {
        next(error);
    }
};

/** POST / - Enrolls a student in a classroom, responding with 201. */
export const createClassStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const payload = req.body as ClassStudent;
        const enrollment = await classStudentService.create(payload);
        res.status(201).json(enrollment);
    } catch (error) {
        next(error);
    }
};

/** PATCH /:id - Updates an enrollment by id and responds with the updated record. */
export const updateClassStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const payload = req.body as ClassStudentUpdate;
        const enrollment = await classStudentService.update(parseId(req.params.id), payload);
        res.status(200).json(enrollment);
    } catch (error) {
        next(error);
    }
};

/** DELETE /:id - Removes an enrollment by id, responding with 204. */
export const deleteClassStudent = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        await classStudentService.remove(parseId(req.params.id));
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

/** DELETE /class/:classId/student/:studentId - Unenrolls a student from a classroom. */
export const deleteClassStudentByPair = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        await classStudentService.removeByStudentAndClass(
            parseId(req.params.studentId),
            parseId(req.params.classId)
        );
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
