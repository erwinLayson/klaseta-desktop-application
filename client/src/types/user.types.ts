export type User = {
    id: number;
    email: string;
    username: string;
    role: UserRole;
};


const ROLES = {
    TEACHER: "teacher",
    STUDENT: "student"
} as const;

type UserRole = typeof ROLES[keyof typeof ROLES]