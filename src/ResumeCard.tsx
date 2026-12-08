import React from "react";
import { Box, Divider, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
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
		<Stack ref={resumeCardRef} className="resume-card" spacing={2} sx={{ width: "100%" }}>
			<Stack direction="row" alignItems="center" justifyContent="space-between">
				<Stack direction="row" spacing={1} alignItems="center">
					<PictureAsPdfIcon />
					<Typography variant="h6">Resume</Typography>
				</Stack>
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
			<Divider />
			<Box ref={previewRef} sx={{ width: "100%", overflow: "hidden", bgcolor: "white" }}>
				{previewWidth > 0 && (
					<Document file={url} loading="Loading resume…" error="Could not load resume. Use the link above to open the PDF.">
						<Page pageNumber={1} width={previewWidth} renderTextLayer={false} renderAnnotationLayer={false} />
					</Document>
				)}
			</Box>
		</Stack>
	);
};
