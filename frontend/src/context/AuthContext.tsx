import React, { createContext, useContext, useEffect, useState } from "react";
import { login as apiLogin, signup as apiSignup, getMe } from "../api/auth";

interface User {
	username: string;
	role: "admin" | "user";
}

interface AuthContextType {
	user: User | null;
	login: (u: string, p: string) => Promise<void>;
	signup: (u: string, p: string) => Promise<void>;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType>(null!);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const [user, setUser] = useState<User | null>(null);

	const fetchMe = async () => {
		try {
			const res = await getMe();
			setUser(res.data);
		} catch (_) {
			setUser(null);
		}
	};

	useEffect(() => {
		fetchMe();
	}, []);

	const login = async (username: string, password: string) => {
		const res = await apiLogin({ username, password });
		localStorage.setItem("access_token", res.data.access_token);
		await fetchMe();
	};

	const signup = async (username: string, password: string) => {
		await apiSignup({ username, password });
	};

	const logout = () => {
		localStorage.removeItem("access_token");
		setUser(null);
	};

	return (
		<AuthContext.Provider value={{ user, login, signup, logout }}>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => useContext(AuthContext);
