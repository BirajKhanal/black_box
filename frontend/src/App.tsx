import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

import AdminDashboard from "./pages/AdminDashboard";
import CSVViewer from "./pages/CSVViewer";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import Login from "./pages/Login";

export default function App() {
	return (
		<BrowserRouter>
			<AuthProvider>
				<Routes>
					<Route path="/login" element={<Login />} />
					<Route path="/signup" element={<Signup />} />

					<Route
						path="/"
						element={
							<ProtectedRoute>
								<UserDashboard />
							</ProtectedRoute>
						}
					/>

					<Route
						path="/admin"
						element={
							<ProtectedRoute role="admin">
								<AdminDashboard />
							</ProtectedRoute>
						}
					/>

					<Route
						path="/csv/:id"
						element={
							<ProtectedRoute>
								<CSVViewer />
							</ProtectedRoute>
						}
					/>
				</Routes>
			</AuthProvider>
		</BrowserRouter>
	);
}
