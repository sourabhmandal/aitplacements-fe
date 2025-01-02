import { ExtendedFile } from "@/types/extendedFile";
import { create } from "zustand";

type FileState = {
  files: ExtendedFile[];
};

type FileAction = {
  appendFiles: (files: File[]) => void;
  removeFile: (id: string) => void;
};

type FileSlice = FileState & FileAction;

export const useFileManagerStore = create<FileSlice>((set) => ({
  files: [],
  appendFiles: (acceptedFiles) => {
    set((state) => {
      const nonDuplicateFiles: ExtendedFile[] = acceptedFiles
        .filter(
          (file) =>
            !state.files.some((f) => f.id === `${file.name}-${file.size}`)
        )
        .map((file) => ({
          file,
          id: `${file.name}-${file.size}`,
          uploadProgress: 0,
          uploadStatus: "idle",
        }));
      return { files: [...state.files, ...nonDuplicateFiles] };
    });
  },
  removeFile: (id: string) => {
    set((state) => ({
      files: state.files.filter((file) => file.id !== id),
    }));
  },
}));
