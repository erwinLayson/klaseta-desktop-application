/** Express application setup: shared middleware, database check, and API route mounting. */
import express from "express";
import type { Express } from "express";
import dotenv from "dotenv";
import { errorMiddleware } from "./middleware/index.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();
const app: Express = express();


// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.CLIENT_URL, // Replace with your frontend URL
  credentials: true, // Allow cookies to be sent
}));

// Check database connection
import { checkDatabaseConnection } from "./database/database.conn.js"
checkDatabaseConnection()

import userRoutes from "./modules/users/users.routes.js";
import authRoutes from "./modules/auths/auth.route.js";
import teacherRoutes from "./modules/teachers/teachers.routes.js";
import studentRoutes from "./modules/students/students.routes.js";
import classroomRoutes from "./modules/classroom/classrooms.routes.js";
import subjectRoutes from "./modules/subject/subjects.routes.js";
import classStudentRoutes from "./modules/class_student/class_student.routes.js";

// Routes
app.use("/api/auth/users", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/classrooms", classroomRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/class-students", classStudentRoutes);

app.use(errorMiddleware);

export default app;
