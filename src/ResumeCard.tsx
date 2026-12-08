import React from "react";
import { Box, Divider, IconButton, Paper, Stack, Tooltip } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.js`;

const url = "/CallumMackenzieResume.pdf";
const fileNameHint = "CallumMackenzieResume.pdf";

export const ResumeCard = ({
	resumeCardRef,
}: {
	resumeCardRef: React.RefObject<HTMLDivElement>
}) => {
	const previewRef = React.useRef<HTMLDivElement>(null);
	const [previewWidth, setPreviewWidth] = React.useState(0);

	React.useEffect(() => {
		const preview = previewRef.current;
		if (!preview) return;
		const observer = new ResizeObserver(([entry]) => {
			setPreviewWidth(Math.floor(entry.contentRect.width));
		});
		observer.observe(preview);
		return () => observer.disconnect();
	}, []);

	function download() {
		const a = document.createElement("a");
		a.href = url;
		a.download = fileNameHint;
		document.body.appendChild(a);
		a.click();
		a.remove();
	}

	return (
		<Paper ref={resumeCardRef} className="resume-card container py-3 px-3 my-5 text-center" elevation={4}>
			<Stack spacing={2}>
				<Stack alignItems="center" spacing={1}>
					<h1>Resume</h1>
					<Divider sx={{ width: "80%" }} />
				</Stack>
				<Stack direction="row" alignItems="center" justifyContent="space-between">
					<span className="resume-file-label">~/callum/CallumMackenzieResume.pdf</span>
					<Stack direction="row">
						<Tooltip title="Open PDF in new tab">
							<IconButton component="a" href={url} target="_blank" rel="noopener noreferrer" aria-label="Open resume PDF in new tab">
								<VisibilityIcon />
							</IconButton>
						</Tooltip>
						<Tooltip title="Download PDF">
							<IconButton onClick={download} aria-label="Download resume PDF">
								<DownloadIcon />
							</IconButton>
						</Tooltip>
					</Stack>
				</Stack>
				<Box ref={previewRef} sx={{ width: "100%", overflow: "hidden", bgcolor: "white" }}>
					{previewWidth > 0 && (
						<Document file={url} loading="Loading resume…" error="Could not load resume. Use the link above to open the PDF.">
							<Page pageNumber={1} width={previewWidth} renderTextLayer={false} renderAnnotationLayer={false} />
						</Document>
					)}
				</Box>
			</Stack>
		</Paper>
	);
};
