/** Data required to enroll a student into a classroom. */
export type ClassStudent = {
    studentId: number;
    classId: number;
    schoolYear?: string | null;
};

/** Stored class-student enrollment record returned to API clients. */
export type PublicClassStudent = {
    id: number;
    studentId: number;
    classId: number;
    schoolYear: string | null;
};

/** Partial set of class-student fields that may be updated. */
export type ClassStudentUpdate = {
    studentId?: number;
    classId?: number;
    schoolYear?: string | null;
};
