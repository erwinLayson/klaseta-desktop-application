import { api } from "../../../utils/api/fetchData";
import type { Student } from "../types/student";

export async function AddStudentModal(event: React.FormEvent<HTMLFormElement>) {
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

    try {
        const response = await api.post('/teacher/students', data);
        const responseData = response.data;


        console.log("Response: ", responseData);
        form.reset();
    } catch (err) {

    }
}