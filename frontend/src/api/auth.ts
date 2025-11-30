import api from "./client";

export interface SignupData {
    username: string;
    password: string;
}

export interface LoginData {
    username: string;
    password: string;
}

export const signup = (data: SignupData) =>
    api.post("/auth/signup", data);

export const login = (data: LoginData) =>
    api.post("/auth/login", data);

export const getMe = () =>
    api.get("/auth/me");
