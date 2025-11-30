import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
	const navigate = useNavigate();
	const { login } = useAuth();

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError("");

		try {
			await login(username, password);
			navigate("/"); // Redirect to dashboard
		} catch (err: any) {
			setError("Invalid username or password");
		}
	}

	return (
		<div style={{ maxWidth: 420, margin: "2rem auto", padding: 16 }}>
			<h2>Welcome Back</h2>

			{error && (
				<div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-6 text-center font-medium">
					{error}
				</div>
			)}

			<form onSubmit={handleSubmit}>
				<div style={{ marginBottom: 12 }}>
					<label htmlFor="username">Username</label>
					<input
						type="text"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						style={{ width: "100%", padding: 8, marginTop: 6 }}
						placeholder="Enter your email"
						required
					/>
				</div>

				<div>
					<label className="block text-gray-700 font-semibold mb-2">
						Password
					</label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						style={{ width: "100%", padding: 8, marginTop: 6 }}
						placeholder="Enter your password"
						required
					/>
				</div>

				<button
					type="submit"
					style={{
						padding: "8px 16px",
						marginTop: "10px",
						cursor: "pointer",
					}}
				>
					Log In
				</button>
			</form>

			<div style={{ marginTop: 12, cursor: "pointer" }}>
				Don't have an account?{" "}
				<span
					onClick={() => navigate("/signup")}
					style={{
						color: "blue",
						background: "none",
						border: "none",
						padding: 0,
					}}
				>
					Sign up
				</span>
			</div>
		</div>
	);
}
