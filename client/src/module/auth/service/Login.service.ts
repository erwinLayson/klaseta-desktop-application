import { useState } from "react";
import { api } from "../../../utils/api/fetchData";
import { useUser } from "../hooks/useUser";
import { useNavigate } from "react-router-dom";

type LoginCredentials = {
    email: string;
    password: string;
}

export function LoginService() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false);
    const {setUser} = useUser();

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
            setUser(response.data.payload ?? null);
            navigate("/teacher/dashboard")
            form.reset()
        } finally {
            setLoading(false);
        }
    }

    return {
        handleLoginSubmit,
        loading
    }
}