/** Classroom CRUD routes mounted at /api/classrooms. */
import { Router } from "express";
import * as classroomsController from "../controller/classrooms.controller.js";

const router: Router = Router();

/** GET / - Lists all classrooms. */
router.get("/", classroomsController.listClassrooms);
/** POST / - Creates a classroom. */
router.post("/", classroomsController.createClassroom);
/** GET /code/:code - Retrieves a classroom by code. */
router.get("/code/:code", classroomsController.getClassroomByCode);
/** GET /teacher/:teacherId - Lists all classrooms assigned to a teacher id. */
router.get("/teacher/:teacherId", classroomsController.getClassroomsByTeacherId);
/** GET /:id - Retrieves a single classroom by id. */
router.get("/:id", classroomsController.getClassroom);
/** PATCH /:id - Updates a classroom by id. */
router.patch("/:id", classroomsController.updateClassroom);
/** DELETE /:id - Removes a classroom by id. */
router.delete("/:id", classroomsController.deleteClassroom);

export default router;
