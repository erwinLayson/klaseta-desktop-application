export type Classroom = {
    name: string;
    code?: string | null;
    section?: string | null;
    gradeLevel: string | null;
    description?: string | null;
    teacherId?: number | null;
    academicYear?: string | null;
    semester?: string | null;
};

/** Stored classroom record including database identifiers. */
export type ClassroomRecord = Classroom & {
    id: number;
};
