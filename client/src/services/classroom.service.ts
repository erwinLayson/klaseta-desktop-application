import { useState } from "react";
import { api } from "../api/fetchData";
import type { Classroom } from "../types/classroom.types";

export function ClassroomService(onSuccess?: () => void) {
    const [loading, setLoading] = useState<boolean>(false);

    async function handleCreateClassroomSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);
        const classroom = {
            name: data.get("name"),
            code: data.get("code"),
            section: data.get("section"),
            gradeLevel: data.get("gradeLevel"),
            description: data.get("description")
        } as Classroom;

        for(const [key, value] of Object.entries(classroom)) {
            if (typeof value !== "string" || value.trim() === "") {
                throw new Error(`Invalid ${key}`);
            }
        }

        setLoading(true);
        try {
            const response = await api.post("classrooms", classroom);
            console.log(response.data)

            form.reset();
            onSuccess?.();
        } catch (error) {
            console.error(error)
        }finally {
            setLoading(false);
        }
    }

    return {
        handleCreateClassroomSubmit,
        loading
    }
}
