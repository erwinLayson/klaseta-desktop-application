import { useState } from "react";
import { api } from "../../../utils/api/fetchData";
import type { Student } from "../types/student";

export function addStudentService(onSuccess?: () => Promise<void> | void) {
    const [isLoading, setIsLoading] = useState(false);

    async function handleCreateStudent(event: React.FormEvent<HTMLFormElement>, onClose?: () => void) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = {
            firstname: formData.get("firstname"),
            middlename: formData.get("middlename"),
            lastname: formData.get("lastname"),
            email: formData.get("email"),
            lrn: formData.get("lrn")
        } as Student

        for (const [key, value] of Object.entries(data)) {
            if (value === undefined || value === null || value === "") {
                throw new Error(`${key} is required`)
            }
        }

        setIsLoading(true);
        try {
            const response = await api.post('/students', data);
            const responseData = response.data;
            console.log("Response: ", responseData);

            form.reset();
            onSuccess?.()
            onClose?.()
        } catch (err) {
            console.error(err)
        } finally {
            setIsLoading(false);
        }
    }


    return {
        handleCreateStudent,
        isLoading
    }
}