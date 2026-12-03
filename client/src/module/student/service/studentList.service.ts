import { useEffect, useState } from "react";
import type { PublicStudent } from "../types/student";
import { api } from "../../../utils/api/fetchData";

export function StudentList() {
    const [students, setStudents] = useState<PublicStudent[] | null>(null)
    const [isloading, setIsLoading] = useState(true);

    async function fetchStudent() {
        setIsLoading(true)
        try {
            const response = await api.get('students');
            const data = response.data?.payload || null;
            console.log(data)
            setStudents(data)
        } catch (err) {
            console.error(err)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchStudent()
    }, [])

    return {
        isloading,
        students,
        fetchStudent
    }
}