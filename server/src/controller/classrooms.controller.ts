import type { NextFunction, Request, Response } from "express";
import classroomsService from "../service/classrooms.service.js";
import type { Classroom, ClassroomUpdate } from "../types/classroom.types.js";

/** Converts a route parameter string into a number, or `NaN` when it is missing. */
const parseId = (value: unknown): number =>
    typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;

/** Extracts a string route parameter safely. */
const parseStringParam = (value: unknown): string =>
    typeof value === "string" ? value : "";

/** GET / - Responds with the list of all classrooms. */
export const listClassrooms = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const classrooms = await classroomsService.findAll();
        res.status(200).json(classrooms);
    } catch (error) {
        next(error);
    }
};

/** GET /:id - Responds with a single classroom by id. */
export const getClassroom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const classroom = await classroomsService.findById(parseId(req.params.id));
        res.status(200).json(classroom);
    } catch (error) {
        next(error);
    }
};

/** GET /code/:code - Responds with the classroom matching the given code. */
export const getClassroomByCode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const classroom = await classroomsService.findByCode(parseStringParam(req.params.code));
        res.status(200).json(classroom);
    } catch (error) {
        next(error);
    }
};

/** GET /teacher/:teacherId - Responds with all classrooms assigned to a teacher id. */
export const getClassroomsByTeacherId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const classrooms = await classroomsService.findByTeacherId(parseId(req.params.teacherId));
        res.status(200).json(classrooms);
    } catch (error) {
        next(error);
    }
};

/** POST / - Creates a classroom, responding with 201. */
export const createClassroom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const payload = req.body as Classroom;
        const classroom = await classroomsService.create(payload);
        res.status(201).json(classroom);
    } catch (error) {
        next(error);
    }
};

/** PATCH /:id - Applies the supplied fields to a classroom and responds with the update. */
export const updateClassroom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const payload = req.body as ClassroomUpdate;
        const classroom = await classroomsService.update(parseId(req.params.id), payload);
        res.status(200).json(classroom);
    } catch (error) {
        next(error);
    }
};

/** DELETE /:id - Removes a classroom and responds with 204 when successful. */
export const deleteClassroom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        await classroomsService.remove(parseId(req.params.id));
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
