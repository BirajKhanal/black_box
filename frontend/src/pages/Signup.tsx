import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
	const { signup } = useAuth();
	const navigate = useNavigate();

	const [form, setForm] = useState({ username: "", password: "" });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
		setForm({ ...form, [e.target.name]: e.target.value });

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			await signup(form.username.trim(), form.password);
			// after signup go to login so user can authenticate
			navigate("/login");
		} catch (err: any) {
			console.error(err);
			setError(
				err?.response?.data?.detail ||
					err?.message ||
					"Signup failed. Please try again."
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div style={{ maxWidth: 420, margin: "2rem auto", padding: 16 }}>
			<h2>Create an account</h2>
			<form onSubmit={onSubmit}>
				<div style={{ marginBottom: 12 }}>
					<label htmlFor="username">Username</label>
					<input
						id="username"
						name="username"
						value={form.username}
						onChange={onChange}
						required
						autoComplete="username"
						style={{ width: "100%", padding: 8, marginTop: 6 }}
					/>
				</div>

				<div style={{ marginBottom: 12 }}>
					<label htmlFor="password">Password</label>
					<input
						id="password"
						name="password"
						type="password"
						value={form.password}
						onChange={onChange}
						required
						autoComplete="new-password"
						style={{ width: "100%", padding: 8, marginTop: 6 }}
					/>
				</div>

				{error && (
					<div style={{ color: "crimson", marginBottom: 12 }}>
						{error}
					</div>
				)}

				<button
					type="submit"
					disabled={loading}
					style={{
						padding: "8px 16px",
						cursor: loading ? "not-allowed" : "pointer",
					}}
				>
					{loading ? "Creating..." : "Sign up"}
				</button>
			</form>

			<div style={{ marginTop: 12, cursor: "pointer" }}>
				Already have an account?{" "}
				<button
					onClick={() => navigate("/login")}
					style={{
						color: "blue",
						background: "none",
						border: "none",
						padding: 0,
					}}
				>
					Log in
				</button>
			</div>
		</div>
	);
}
