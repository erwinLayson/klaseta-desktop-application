/** Data required to enroll a student for an academic year. */
export type Enrollment = {
    studentId: number;
    academicYear: string;
    gradeLevel?: string | null;
    section?: string | null;
    status?: EnrollmentStatus;
};

/** Stored enrollment row data, used by the data layer. */
export type EnrollmentRecord = Enrollment & {
    id: number;
};

/** Enrollment fields returned by the API. */
export type PublicEnrollment = {
    id: number;
    studentId: number;
    academicYear: string;
    gradeLevel: string | null;
    section: string | null;
    status: EnrollmentStatus;
};

/** Partial set of enrollment fields that may be changed by an update request. */
export type EnrollmentUpdate = {
    studentId?: number;
    academicYear?: string;
    gradeLevel?: string | null;
    section?: string | null;
    status?: EnrollmentStatus;
};

/** Constant values for the states an enrollment can be in. */
export const enrollmentStatuses = {
    ACTIVE: "active",
    INACTIVE: "inactive",
} as const;

/** Union of all values declared in {@link enrollmentStatuses}. */
export type EnrollmentStatus = (typeof enrollmentStatuses)[keyof typeof enrollmentStatuses];
