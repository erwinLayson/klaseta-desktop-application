import { useState } from "react";
import { api } from "../../../utils/api/fetchData";

type Teacher = {
    firstname: string,
    middlename: string,
    lastname: string,
    username: string,
    email: string,
    password: string,
    department?: string
};

export function RegisterService() {
    const [loading, setLoading] = useState<boolean>(false);

    async function handleRegisterSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);
        const registerData = {
            firstname: data.get("firstname"),
            middlename: data.get("middlename"),
            lastname: data.get("lastname"),
            username: data.get("username"),
            email: data.get("email"),
            password: data.get("password"),
            ...(data.get("department") ? {
                department: data.get("department")
            } : {})
        } as Teacher;

        for(const [key, value] of Object.entries(registerData)) {
            if (typeof value !== "string" || value.trim() === "") {
                throw new Error(`Invalid ${key}`);
            }
        }

        setLoading(true);
        try {
            const response = await api.post('auth/users/register', registerData)
            console.log(response.data)
            
            form.reset();
        } catch (error) {
            console.error(error)
        }finally {
            setLoading(false);
        }
    }

    return {
        handleRegisterSubmit,
        loading
    }
}