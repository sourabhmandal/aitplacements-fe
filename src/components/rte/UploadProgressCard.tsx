import { formatBytes } from "@/common/toString";
import { useFileManagerStore } from "@/hooks/useFileManagerStore";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { Box, Card, IconButton, LinearProgress, Typography } from "@mui/joy";
import { useCallback } from "react";
import { FileThumbnail } from "./FileThumbnail";
export function UploadProgressCard({
  file,
  id,
  uploadProgress,
  uploadStatus,
}: UploadProgressCardProps) {
  const removeFile = useFileManagerStore((state) => state.removeFile);
  const fileExt = file.name.split(".").pop();
  const fileName =
    file.name.split(".")[0].length > 10
      ? file.name.split(".")[0].substring(0, 50) + "..."
      : file.name.split(".")[0];

  const getColorStatus = useCallback(() => {
    switch (uploadStatus) {
      case "error":
        return "danger";
      case "success":
        return "success";
      case "uploading":
        return "primary";
      default:
        return "neutral";
    }
  }, [uploadStatus]);

  function handleUploadCancel(e: React.MouseEvent) {
    e.stopPropagation();
    removeFile(id);
  }

  return (
    <Card component="div" variant="plain" sx={{ p: 1, m: 0 }}>
      <Box display="flex" gap={1} alignItems="center" width={1}>
        <FileThumbnail name={file.name} />
        <Box
          display={"flex"}
          flexDirection={"column"}
          justifyContent="space-between"
          width={1}
        >
          <Box display="flex" justifyContent={"space-between"} gap={2}>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography
                level="title-sm"
                textColor={"common.white"}
                sx={{ mixBlendMode: "difference" }}
              >
                {`${fileName} .${fileExt}`}
              </Typography>
              <Typography level="body-sm" color="neutral">
                {formatBytes(file.size)}
              </Typography>
            </Box>
            <Typography level="title-lg">
              {`${Math.round(uploadProgress ?? 0)}%`}
            </Typography>
          </Box>
          <LinearProgress
            determinate
            value={uploadProgress}
            aria-label={`Progress: ${uploadProgress ?? 0}%`}
            variant="outlined"
            color={getColorStatus()}
          />
        </Box>

        <IconButton onClick={handleUploadCancel} color="danger" variant="plain">
          <RemoveCircleOutlineIcon />
        </IconButton>
      </Box>
    </Card>
  );
}

interface UploadProgressCardProps {
  file: File;
  id: string;
  uploadProgress: number;
  uploadStatus: "idle" | "uploading" | "success" | "error";
}
