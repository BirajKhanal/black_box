import { useEffect, useState } from "react";
import { listCSVs } from "../api/csv";
import { Box, Button, Card, Link, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
	const { user, logout } = useAuth();
	const [files, setFiles] = useState<any[]>([]);
	const navigate = useNavigate();

	const load = async () => {
		const res = await listCSVs();
		setFiles(res.data);
	};

	useEffect(() => {
		load();
		// connect websocket
		const socket = new WebSocket("ws://localhost:8000/ws/csvs"); // adjust URL
		socket.onopen = () => console.log("WebSocket connected");
		socket.onmessage = (event) => {
			const data = JSON.parse(event.data);
			if (data.event === "csv_list_updated") {
				load(); // refresh CSV list
			}
		};
		socket.onclose = () => console.log("WebSocket disconnected");

		return () => {
			socket.close();
		};
	}, []);

	return (
		<Card
			elevation={0}
			sx={{
				width: "50%",
				margin: "auto",
				mt: 5,
				backgroundColor: "#FFf",
			}}
		>
			<Box
				sx={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
				}}
			>
				<Typography
					variant="h3"
					sx={{
						mb: 2,
					}}
				>
					Available CSVs
				</Typography>
				<Box
					gap={2}
					sx={{
						display: "flex",
					}}
				>
					<Button variant="contained" onClick={logout}>
						Logout
					</Button>
					{user?.role === "admin" && (
						<Button
							variant="contained"
							onClick={() => navigate("/admin")}
						>
							Admin Dashboard
						</Button>
					)}
				</Box>
			</Box>
			<Box
				sx={{
					border: 1,
					borderColor: "#E0E0E0",
				}}
			>
				{files.map((f, i) => (
					<Typography
						sx={{
							p: 2,
							borderBottom: i === files.length - 1 ? 0 : 1,
							borderColor: "#E0E0E0",
						}}
					>
						<Link href={`/csv/${f.id}`} underline="none">
							{f.filename}
						</Link>
					</Typography>
				))}
			</Box>
		</Card>
	);
}
