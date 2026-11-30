/** Subject CRUD routes mounted at /api/subjects. */
import { Router } from "express";
import * as subjectsController from "../controller/subjects.controller.js";

const router: Router = Router();

/** GET / - Lists all subjects. */
router.get("/", subjectsController.listSubjects);
/** POST / - Creates a subject. */
router.post("/", subjectsController.createSubject);
/** GET /code/:code - Retrieves a subject by code. */
router.get("/code/:code", subjectsController.getSubjectByCode);
/** GET /:id - Retrieves a single subject by id. */
router.get("/:id", subjectsController.getSubject);
/** PATCH /:id - Updates a subject by id. */
router.patch("/:id", subjectsController.updateSubject);
/** DELETE /:id - Removes a subject by id. */
router.delete("/:id", subjectsController.deleteSubject);

export default router;
