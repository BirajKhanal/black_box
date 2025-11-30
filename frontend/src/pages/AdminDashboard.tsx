import { useEffect, useState } from "react";
import { deleteCSV, listCSVs, uploadCSV } from "../api/csv";
import { Box, Button, Card, Link, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

const VisuallyHiddenInput = styled("input")({
	clip: "rect(0 0 0 0)",
	clipPath: "inset(50%)",
	height: 1,
	overflow: "hidden",
	position: "absolute",
	bottom: 0,
	left: 0,
	whiteSpace: "nowrap",
	width: 1,
});

export default function AdminDashboard() {
	const navigate = useNavigate();
	const [files, setFiles] = useState<any[]>([]);

	const load = async () => {
		const res = await listCSVs();
		setFiles(res.data);
	};

	const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		if (!e.target.files?.length) return;
		await uploadCSV(e.target.files[0]);
		await load();
	};

	const deleteFile = async (id: number) => {
		await deleteCSV(id);
		await load();
	};

	useEffect(() => {
		load();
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
					flexDirection: "row",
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
					Admin Panel
				</Typography>
				<Button variant="contained" onClick={() => navigate("/")}>
					Dashboard
				</Button>
			</Box>

			<Button
				component="label"
				role={undefined}
				variant="contained"
				tabIndex={-1}
			>
				Upload files
				<VisuallyHiddenInput type="file" onChange={upload} multiple />
			</Button>

			<Box
				sx={{
					mt: 2,
					border: 1,
					borderColor: "#E0E0E0",
				}}
			>
				{files.map((f, i) => (
					<Box
						gap={2}
						sx={{
							display: "flex",
							flexDirection: "row",
							alignItems: "center",
							borderBottom: i === files.length - 1 ? 0 : 1,
							borderColor: "#E0E0E0",
						}}
					>
						<Typography
							sx={{
								p: 2,
							}}
						>
							<Link href={`/csv/${f.id}`} underline="none">
								{f.filename}
							</Link>
						</Typography>
						<Button
							variant="contained"
							color="error"
							onClick={() => deleteFile(f.id)}
						>
							Delete
						</Button>
					</Box>
				))}
			</Box>
		</Card>
	);
}
