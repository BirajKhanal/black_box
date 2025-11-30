import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCSVContent } from "../api/csv";

// Import MUI components
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { Button, Card } from "@mui/material";

// Assuming the first row is always the header for better presentation
const HAS_HEADER = true;

export default function CSVViewer() {
	const { id } = useParams();
	const [rows, setRows] = useState<string[][]>([]);
	const [error, setError] = useState<string | null>(null);
	const navigate = useNavigate();

	useEffect(() => {
		(async () => {
			setError(null);
			try {
				const res = await getCSVContent(Number(id));
				setRows(res.data.rows || []); // Ensure it handles null/undefined data safely
			} catch (err) {
				console.error("Failed to fetch CSV content:", err);
				setError("Failed to load CSV content.");
			}
		})();
	}, [id]);

	if (error) {
		return <Box color="error.main">{error}</Box>;
	}

	if (rows.length === 0) {
		return <Box>No data available for this CSV file.</Box>;
	}

	// Determine the data rows (excluding the header if HAS_HEADER is true)
	const dataRows = HAS_HEADER ? rows.slice(1) : rows;
	// Determine the header row
	const headerRow = HAS_HEADER ? rows[0] : null;

	return (
		<Box
			sx={{
				p: 2,
			}}
		>
			<Button
				variant="contained"
				sx={{
					mb: 2,
				}}
				onClick={() => navigate(-1)}
			>
				Back
			</Button>
			<TableContainer component={Paper}>
				<Table
					sx={{ minWidth: 650 }}
					aria-label="CSV content table"
					stickyHeader
				>
					{/* Render the Header Row (if available) */}
					{headerRow && (
						<TableHead>
							<TableRow>
								{headerRow.map((c, j) => (
									<TableCell
										key={j}
										sx={{ fontWeight: "bold" }}
									>
										{c}
									</TableCell>
								))}
							</TableRow>
						</TableHead>
					)}

					{/* Render the Data Rows */}
					<TableBody>
						{dataRows.map((r, i) => (
							<TableRow
								key={i}
								// Add a subtle zebra-striping style for readability
								sx={{
									"&:nth-of-type(odd)": {
										backgroundColor: "action.hover",
									},
								}}
							>
								{r.map((c, j) => (
									// Use the 'scope' attribute for the first cell if you want to emphasize it
									<TableCell
										key={j}
										component={
											j === 0 && !HAS_HEADER ? "th" : "td"
										}
										scope={
											j === 0 && !HAS_HEADER
												? "row"
												: undefined
										}
									>
										{c}
									</TableCell>
								))}
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</Box>
	);
}
