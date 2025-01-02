"use client";
// import { UploadFileResponse } from "@/app/api/upload/route";
import { useFileManagerStore } from "@/hooks/useFileManagerStore";
import FileUploadRoudedIcon from "@mui/icons-material/FileUploadRounded";
import { Box, Divider, Modal, Stack, Typography } from "@mui/joy";
import { ButtonBase } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Dispatch, SetStateAction } from "react";
import { useDropzone } from "react-dropzone";
// import useSWRMutation from "swr/mutation";
// import {
//   DELETE_UPLOAD_API,
//   UPLOAD_FILE_API,
// } from "../constants/backend-routes";
import { formatBytes } from "@/common/toString";
import { useToast } from "@/hooks/useToast";
import { ExtendedFile } from "@/types/extendedFile";
import { DialogTitle, ModalClose, ModalDialog, ModalOverflow } from "@mui/joy";
import { UploadProgressCard } from "./UploadProgressCard";
// import {
//   sendSwrDeleteRequest,
//   sendSwrFileUploadRequest,
// } from "../utils/api.utils";
// import { CreateNoticeFormData, FileData } from "./NoticeEditorMui"; // Adjust the import path as necessary

interface UploadFilesDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  noticeId?: string;
  isLoadingSync: "loading" | "success" | "slate";
  setIsLoadingSync: Dispatch<SetStateAction<"loading" | "success" | "slate">>;
}

export function UploadFilesModal({ open, setOpen }: UploadFilesDialogProps) {
  const toast = useToast();
  const theme = useTheme();
  // const { watch, setValue } = useFormContext<CreateNoticeFormData>();
  const maxFileSize = 104857600; // 100MB = 100 * 1024 * 1024 = 104857600 bytes
  const maxFilesAllowed = 20;
  const appendFiles = useFileManagerStore((state) => state.appendFiles);
  const files = useFileManagerStore((state) => state.files);
  // const {
  //   data: CreateUploadResponse,
  //   isMutating: CreateUploadLoading,
  //   trigger: mutateCreateUpload,
  // } = useSWRMutation(UPLOAD_FILE_API, sendSwrFileUploadRequest);

  // const {
  //   data: DeleteUploadResponse,
  //   isMutating: isDeleteUploadLoading,
  //   trigger: mutateDeleteUpload,
  // } = useSWRMutation(
  //   DELETE_UPLOAD_API,
  //   sendSwrDeleteRequest<{
  //     file_path: string;
  //   }>
  // );

  // -- sync save on file upload and delete --
  const onDrop = async (droppedFiles: Array<File>) => {
    appendFiles(droppedFiles);
    //   if (!noticeId)
    //     return toast.showToast("Please Add Notice Title First", null, "error");
    //   setIsLoadingSync("loading");
    //   const remoteUploadData = await mutateCreateUpload({
    //     noticeId: noticeId,
    //     files: droppedFiles,
    //   });
    //   const parsedResponse = UploadFileResponse.safeParse(remoteUploadData);
    //   if (!parsedResponse.success) {
    //     console.error("Zod parsing error:", parsedResponse.error);
    //   } else {
    //     console.log("Parsed data:", parsedResponse.data);
    //     setValue("files", parsedResponse.data.uploads, { shouldValidate: true });
    //   }
    //   setIsLoadingSync("success");
    // };
    // const deleteUpload = (filepath: string) => {
    //   mutateDeleteUpload({
    //     file_path: filepath,
    //   });
    //   const newFilesAfterDelete = files.filter((f) => f.filepath !== filepath);
    //   setValue("files", newFilesAfterDelete, { shouldValidate: true });
    //   // api call for deleting files
  };
  // ----------------------------

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    maxFiles: maxFilesAllowed,
    maxSize: maxFileSize,
    noDragEventsBubbling: true, // Prevent bubbling of drag events
    multiple: true,
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
        ".xls",
        ".csv",
        ".ods",
      ],
      "application/vnd.openxmlformats-officedocument.presentationml.presentation":
        [".ppt", ".pptx", ".odp", ".pdf", ".key"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [],
      "application/pdf": [".pdf"],
      "application/msword": [".doc", ".docx"],
      "application/zip": [".zip"],
      "text/csv": [".csv"],
      "image/*": [
        ".png",
        ".jpg",
        ".jpeg",
        ".gif",
        ".svg",
        ".webp",
        ".bmp",
        ".ico",
      ],
    },
    onDrop,
    onError: (error) => {
      console.error("Error in file upload", error);
      toast.showToast("Error in file upload", error.message, "error");
    },
  });

  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
      }}
    >
      <ModalOverflow
        sx={{
          [theme.breakpoints.up("md")]: {
            marginLeft: theme.spacing(30),
          },
          [theme.breakpoints.down("md")]: {
            marginTop: theme.spacing(6),
          },
        }}
      >
        <ModalDialog layout={"center"} sx={{ width: "80%" }}>
          <ModalClose />
          <DialogTitle>
            <Typography>Upload Attachments</Typography>
          </DialogTitle>
          <Box>
            <toast.ToastComponent />
            <ButtonBase
              sx={(theme) => ({
                background: isDragActive ? "grey" : "white",
                padding: theme.spacing(2),
                height: 200,
                width: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                border: `${theme.shape.borderRadius / 1.2}px dashed ${
                  theme.palette.primary.light
                }`,
                cursor: "pointer",
                marginBottom: theme.spacing(3),
              })}
              {...getRootProps()}
            >
              <input
                {...getInputProps()}
                style={{
                  display: "none",
                }}
              />
              <FileUploadRoudedIcon fontSize="large" color={"action"} />
              <Stack sx={{ alignItems: "center", gap: 0.3 }}>
                <Typography level="title-sm" color="primary">
                  {isDragActive
                    ? "Drag the files here..."
                    : "Drag 'n' Drop some files here"}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography level="body-sm">
                  {!isDragActive &&
                    `max ${maxFilesAllowed} files, max ${formatBytes(
                      maxFileSize
                    )} each`}
                </Typography>
                <Typography
                  level="body-sm"
                  sx={{
                    px: 1,
                    py: 0.2,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 10,
                    backgroundColor: "divider",
                  }}
                >
                  {!isDragActive &&
                    ".pdf .doc .docx .xls .xlsx .ppt .pptx .zip .jpg .jpeg .png .gif .csv"}
                </Typography>
              </Stack>
            </ButtonBase>
            <Stack sx={{ gap: 1, width: 1 }}>
              <Box display={"flex"} gap={2}>
                <Typography level="body-xs">
                  {`Total Files: ${files.length}`}
                </Typography>
                <Typography level="body-xs">
                  {`Total Size:
                  ${formatBytes(
                    files.reduce((acc, f) => acc + f.file.size, 0)
                  )}`}
                </Typography>
              </Box>

              {files &&
                files.map((file: ExtendedFile) => (
                  <UploadProgressCard {...file} key={file.id} />
                ))}
            </Stack>
          </Box>
        </ModalDialog>
      </ModalOverflow>
    </Modal>
  );
}
