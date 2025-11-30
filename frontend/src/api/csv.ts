import api from "./client";

export const listCSVs = () =>
    api.get("/csv");

export const getCSVContent = (id: number) =>
    api.get(`/csv/${id}`);

export const uploadCSV = (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return api.post("/csv/upload", form, {
        headers: { "Content-Type": "multipart/form-data" }
    });
};

export const deleteCSV = (id: number) =>
    api.delete(`/csv/${id}`);
