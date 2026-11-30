import type { NextFunction, Request, Response } from "express";
import subjectsService from "../service/subjects.service.js";
import type { Subject, SubjectUpdate } from "../types/subject.types.js";

/** Converts a route parameter string into a number, or `NaN` when it is missing. */
const parseId = (value: unknown): number =>
    typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;

/** Extracts a string route parameter safely. */
const parseStringParam = (value: unknown): string =>
    typeof value === "string" ? value : "";

/** GET / - Responds with the list of all subjects. */
export const listSubjects = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const subjects = await subjectsService.findAll();
        res.status(200).json(subjects);
    } catch (error) {
        next(error);
    }
};

/** GET /:id - Responds with a single subject by id. */
export const getSubject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const subject = await subjectsService.findById(parseId(req.params.id));
        res.status(200).json(subject);
    } catch (error) {
        next(error);
    }
};

/** GET /code/:code - Responds with the subject matching the given code. */
export const getSubjectByCode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const subject = await subjectsService.findByCode(parseStringParam(req.params.code));
        res.status(200).json(subject);
    } catch (error) {
        next(error);
    }
};

/** POST / - Creates a subject, responding with 201. */
export const createSubject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const payload = req.body as Subject;
        const subject = await subjectsService.create(payload);
        res.status(201).json(subject);
    } catch (error) {
        next(error);
    }
};

/** PATCH /:id - Applies the supplied fields to a subject and responds with the update. */
export const updateSubject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const payload = req.body as SubjectUpdate;
        const subject = await subjectsService.update(parseId(req.params.id), payload);
        res.status(200).json(subject);
    } catch (error) {
        next(error);
    }
};

/** DELETE /:id - Removes a subject and responds with 204 when successful. */
export const deleteSubject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        await subjectsService.remove(parseId(req.params.id));
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
