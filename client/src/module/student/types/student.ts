/** Data required to create a student profile and its linked user account. */
export type Student = {
    firstname: string;
    middlename: string;
    lastname: string;
    email: string;
    gradeLevel?: string | null;
    section?: string | null;
    lrn?: string | null;
};

/** Student fields returned by the API. */
export type PublicStudent = {
    id: number;
    userId: number;
    firstname: string;
    middlename: string;
    lastname: string;
    gradeLevel: string | null;
    section: string | null;
    lrn: string | null;
};
