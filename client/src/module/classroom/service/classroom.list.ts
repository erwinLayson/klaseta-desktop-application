import {  useEffect, useState } from "react";
import type { ClassroomRecord } from "../types/classroom.types";
import { api } from "../../../utils/api/fetchData";

export const ClassroomList = () => {
    // Implementation for listing classrooms
    const [classrooms, setClassrooms] = useState<ClassroomRecord[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // Implementation for fetching classrooms from the server and updating state
      const [classroomDetails, setClassroomDetails] = useState<ClassroomRecord | null>(null)

    // Fetch classrooms from the server and update state
    async function fetchClassroomsList() {
        // Fetch classrooms from the server and update state
        setLoading(true);

        try{
            const response = await api.get("classrooms");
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
        loading,
        classrooms,
        classroomDetails,
        fetchClassroomsList,
        setClassroomDetails
     };
}