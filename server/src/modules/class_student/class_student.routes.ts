/** Class-student enrollment routes mounted at /api/class-students. */
import { Router } from "express";
import * as classStudentController from "./class_student.controller.js";

const router: Router = Router();

/** GET / - Lists all class-student enrollments. */
router.get("/", classStudentController.listClassStudents);
/** POST / - Enrolls a student into a classroom. */
router.post("/", classStudentController.createClassStudent);
/** GET /class/:classId - Lists all enrollments for a classroom. */
router.get("/class/:classId", classStudentController.getClassStudentsByClassId);
/** GET /student/:studentId - Lists all enrollments for a student. */
router.get("/student/:studentId", classStudentController.getClassStudentsByStudentId);
/** DELETE /class/:classId/student/:studentId - Unenrolls a student from a classroom. */
router.delete("/class/:classId/student/:studentId", classStudentController.deleteClassStudentByPair);
/** GET /:id - Retrieves a single enrollment by id. */
router.get("/:id", classStudentController.getClassStudent);
/** PATCH /:id - Updates an enrollment by id. */
router.patch("/:id", classStudentController.updateClassStudent);
/** DELETE /:id - Removes an enrollment by id. */
router.delete("/:id", classStudentController.deleteClassStudent);

export default router;
