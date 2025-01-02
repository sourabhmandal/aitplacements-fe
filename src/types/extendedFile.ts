export type ExtendedFile = {
  file: File;
  id: string;
  uploadProgress: number;
  uploadStatus: "uploading" | "success" | "error" | "idle";
};
