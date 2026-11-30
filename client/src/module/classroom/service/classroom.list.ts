import {  useEffect, useState } from "react";
import type { ClassroomRecord } from "../types/classroom.types";
import { api } from "../../../utils/api/fetchData";

export const ClassroomList = () => {
    // Implementation for listing classrooms
    const [classrooms, setClassrooms] = useState<ClassroomRecord[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    async function fetchClassroomsList() {
        // Fetch classrooms from the server and update state
        setLoading(true);

        try{
            const response = await api.get("classrooms");
            console.log("Fetched classrooms:", response.data);
            setClassrooms(response.data?.payload || []);
        }catch(err){
            setClassrooms([]);
            console.error("Error fetching classrooms:", err);
        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchClassroomsList();
    }, []);

    return { 
        classrooms, 
        loading,
        fetchClassroomsList
     };
}