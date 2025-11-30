import type React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({
	children,
	role,
}: {
	children: React.JSX.Element;
	role?: "admin" | "user";
}) {
	const { user } = useAuth(); // make sure your AuthContext provides loading state
	const token = localStorage.getItem("access_token");

	// If no token, redirect to login
	if (!token) return <Navigate to="/login" />;

	// If a role is required, check it
	if (role && user) {
		if (role === "admin" && user.role !== "admin")
			return <Navigate to="/" />;
		if (role === "user" && user.role !== "user")
			return <Navigate to="/admin" />;
	}

	// Otherwise, render children
	return children;
}
