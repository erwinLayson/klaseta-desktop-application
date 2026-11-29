import { useState } from "react";
import { api } from "../api/fetchData";

type LoginCredentials = {
    email: string;
    password: string;
}

export function LoginPagesService() {
    const [loading, setLoading] = useState<boolean>(false);

    async function handleLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget
        const data = new FormData(form);

        const credential = {
            email: data.get("email"),
            password: data.get("password")
        } as LoginCredentials;

        for(const [key, value] of Object.entries(credential)) {
            if (typeof value !== "string" || value.trim() === "") {
                throw new Error(`Invalid ${key}`);
            }
        }

        setLoading(true);
        try {
            const response = await api.post('auth/users/login', credential)
            console.log(response.data)
            form.reset()
        }catch(err) {
            throw err
        } finally {
            setLoading(false);
        }
    }

    return {
        handleLoginSubmit,
        loading
    }
}