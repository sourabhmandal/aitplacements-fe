"use client";
import { useToast } from "@/hooks/useToast";
import AddIcon from "@mui/icons-material/Add";
import AdjustIcon from "@mui/icons-material/Adjust";
import CheckIcon from "@mui/icons-material/Check";
import FilePresentIcon from "@mui/icons-material/FilePresent";
import {
  Autocomplete,
  AutocompleteOption,
  Box,
  Button,
  ButtonGroup,
  Chip,
  createFilterOptions,
  DialogActions,
  DialogTitle,
  FormControl,
  IconButton,
  Input,
  ListItemDecorator,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Typography,
  useTheme,
} from "@mui/joy";
import Bold from "@tiptap/extension-bold";
import BulletedList from "@tiptap/extension-bullet-list";
import Document from "@tiptap/extension-document";
import Heading from "@tiptap/extension-heading"; // Import the Heading extension
import Highlight from "@tiptap/extension-highlight";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Italics from "@tiptap/extension-italic";
import LinkBubbleMenuHandler from "@tiptap/extension-link";
import UnorderList from "@tiptap/extension-list-item";
import OrderedList from "@tiptap/extension-ordered-list";
import Paragraph from "@tiptap/extension-paragraph";
import Strike from "@tiptap/extension-strike";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import Text from "@tiptap/extension-text";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import css from "./editor.module.css";

// import { TCreateNoticeRequest } from "@/app/api/notice/route";
// import { CREATE_NOTICE_API } from "@/components/constants/backend-routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircularProgress } from "@mui/joy";
import Placeholder from "@tiptap/extension-placeholder";
import {
  MenuButtonAlignCenter,
  MenuButtonAlignLeft,
  MenuButtonAlignRight,
  MenuButtonBold,
  MenuButtonBulletedList,
  MenuButtonHighlightColor,
  MenuButtonHorizontalRule,
  MenuButtonItalic,
  MenuButtonOrderedList,
  MenuButtonStrikethrough,
  MenuButtonSubscript,
  MenuButtonSuperscript,
  MenuButtonUnderline,
  MenuControlsContainer,
  MenuDivider,
  MenuSelectHeading,
  RichTextEditor,
  type RichTextEditorRef,
} from "mui-tiptap";
// import { useSession } from "next-auth/react";
import { UploadFilesModal } from "@/components/rte/UploadFilesModal";
import { Dispatch, SetStateAction, Suspense, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
// import useSWRMutation from "swr/mutation";
import { z } from "zod";
// import { NotificationResponse, sendSwrPostRequest } from "../utils/api.utils";
import { Divider } from "@mui/joy";
interface NoticeEditorProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  noticeId: string;
  noticeTitle?: string;
  isPublished?: boolean;
  files?: Array<FileData>;
  content?: string;
  mode: "create" | "update";
}

const extensions = [
  Document,
  Paragraph,
  Text,
  TextStyle,
  Heading.configure({ levels: [1, 2, 3, 4, 5, 6] }),
  Bold,
  Italics,
  Underline,
  Strike,
  TextAlign,
  LinkBubbleMenuHandler,
  HorizontalRule,
  UnorderList,
  OrderedList,
  Subscript,
  Superscript,
  BulletedList,
  Highlight,
  Placeholder.configure({ placeholder: "Start typing..." }),
];

interface FilmOptionType {
  inputValue?: string;
  title: string;
  year?: number;
}
const filter = createFilterOptions<FilmOptionType>();

export function TiptapRTE({
  open,
  setOpen,
  noticeTitle,
  isPublished,
  files,
  content,
  mode,
}: NoticeEditorProps) {
  const rteRef = useRef<RichTextEditorRef>(null);
  // const session = useSession();
  const toast = useToast();
  const [editorContentChanged, setEditorContentChanged] = useState(false);
  const theme = useTheme();
  const [openAttachmentModal, setOpenAttachmentModal] = useState(false);
  const [isLoadingSync, setIsLoadingSync] = useState<
    "slate" | "loading" | "success"
  >("slate");
  const [value, setValue] = useState<FilmOptionType[]>([]);

  const methods = useForm<CreateNoticeFormData>({
    resolver: zodResolver(CreateNoticeSchema),
    defaultValues: {
      title: noticeTitle ?? "",
      files: files ?? [],
      isPublished: isPublished ? "true" : "false",
    },
  });
  // const data = methods.watch();

  // const {
  //   data: createNoticeResponse,
  //   error: createNoticeError,
  //   isMutating: submitCreateNoticeButtonLoading,
  //   trigger: createNoticePostApiCall,
  // } = useSWRMutation(
  //   CREATE_NOTICE_API,
  //   sendSwrPostRequest<TCreateNoticeRequest>,
  //   {
  //     onError: () => {
  //       const parsedResponse =
  //         NotificationResponse.safeParse(createNoticeError);
  //       if (parsedResponse.success) {
  //         toast.showToast(
  //           parsedResponse.data?.message ?? "",
  //           null,
  //           parsedResponse.data?.status ?? "error"
  //         );
  //       }
  //     },
  //   }
  // );

  const handleOnSubmit = async (data: CreateNoticeFormData) => {
    if (data.title.length < 1) return;

    setIsLoadingSync("loading");
    // await createNoticePostApiCall({
    //   id: noticeId,
    //   title: data.title,
    //   content: JSON.stringify(rteRef.current?.editor?.getJSON()),
    //   contentHtml: String(rteRef.current?.editor?.getHTML()),
    //   adminEmail: session.data?.user.email ?? "",
    //   isPublished: data.isPublished === "true" ? true : false,
    // });
    setIsLoadingSync("success");
  };

  // useEffect(() => {
  //   if (data.title.length < 1) return;

  //   // Define the debounced function
  //   const debouncedSync = _.debounce(async () => {
  //     if (data.title.length < 1) return;
  //     setIsLoadingSync("loading");
  //     const response = await handleOnSubmit(data);
  //     const parsedResponse = NotificationResponse.safeParse(response);

  //     toast.showToast(
  //       parsedResponse.data?.message ?? "",
  //       null,
  //       parsedResponse.data?.status ?? "error"
  //     );

  //     setIsLoadingSync("success");
  //   }, 1000);

  //   // Call the debounced function
  //   debouncedSync();

  //   // Clean up the debounce on unmount or if `data` changes
  //   return () => {
  //     debouncedSync.cancel();
  //   };
  // }, [data.title, editorContentChanged]);

  return (
    <Suspense
      fallback={
        <Box
          display="flex"
          height="80vh"
          justifyContent="center"
          alignItems="center"
          gap={2}
        >
          <CircularProgress size={"md"} />
          <Typography level="title-md">Loading editor...</Typography>
        </Box>
      }
    >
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
          <ModalDialog layout={"fullscreen"}>
            <ModalClose />
            <DialogTitle>
              <Typography>Write a Notice</Typography>
              {isLoadingSync == "slate" ? (
                <Chip
                  startDecorator={<AdjustIcon fontSize="small" />}
                  size="sm"
                  // sx={{
                  //   backgroundColor: alpha(theme.palette.secondary.main, 0.3),
                  //   color: alpha(theme.palette.secondary.dark, 1),
                  // }}
                  variant="outlined"
                  color="neutral"
                >
                  Slate
                </Chip>
              ) : isLoadingSync == "loading" ? (
                <Chip
                  startDecorator={<CircularProgress size={"sm"} />}
                  size="sm"
                  // sx={{
                  //   backgroundColor: alpha(theme.palette.warning.main, 0.3),
                  //   color: alpha(theme.palette.warning.dark, 1),
                  // }}
                  variant="outlined"
                  color="warning"
                >
                  Save in Progress
                </Chip>
              ) : (
                <Chip
                  startDecorator={<CheckIcon fontSize={"small"} />}
                  size="sm"
                  // sx={{
                  //   backgroundColor: alpha(theme.palette.success.main, 0.3),
                  //   color: alpha(theme.palette.success.dark, 1),
                  // }}
                  variant="outlined"
                  color="success"
                >
                  Saved
                </Chip>
              )}
            </DialogTitle>
            <Divider />
            <toast.ToastComponent />
            <FormProvider {...methods}>
              <form
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
                onSubmit={methods.handleSubmit(handleOnSubmit)}
              >
                <UploadFilesModal
                  isLoadingSync="success"
                  setIsLoadingSync={() => {}}
                  open={openAttachmentModal}
                  setOpen={setOpenAttachmentModal}
                />
                <FormControl required size="sm">
                  <Input
                    type="text"
                    fullWidth
                    size="lg"
                    placeholder="Title"
                    required
                    variant="outlined"
                    {...methods.register("title", { required: true })}
                  />
                </FormControl>
                <Autocomplete
                  value={value}
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                  filterOptions={(options, params) => {
                    const filtered = filter(options, params);

                    const { inputValue } = params;
                    // Suggest the creation of a new value
                    const isExisting = options.some(
                      (option) => inputValue === option.title
                    );
                    if (inputValue !== "" && !isExisting) {
                      filtered.push({
                        inputValue,
                        title: `Add "${inputValue}"`,
                      });
                    }

                    return filtered;
                  }}
                  selectOnFocus
                  clearOnBlur
                  handleHomeEndKeys
                  multiple
                  options={top100Films}
                  getOptionLabel={(option) => {
                    // Value selected with enter, right from the input
                    if (typeof option === "string") {
                      return option;
                    }
                    // Add "xxx" option created dynamically
                    if (option.inputValue) {
                      return option.inputValue;
                    }
                    // Regular option
                    return option.title;
                  }}
                  renderOption={(props, option) => (
                    <AutocompleteOption {...props}>
                      {option.title?.startsWith('Add "') && (
                        <ListItemDecorator>
                          <AddIcon />
                        </ListItemDecorator>
                      )}
                      {option.title}
                    </AutocompleteOption>
                  )}
                  sx={{ width: "100%" }}
                />
                <FormControl required size="sm">
                  <RichTextEditor
                    onUpdate={({ editor }) => {
                      setEditorContentChanged((prev) => !prev);
                    }}
                    content={content}
                    ref={rteRef}
                    className={css.editorContent}
                    extensions={extensions}
                    renderControls={() => (
                      <MenuControlsContainer>
                        <MenuSelectHeading />
                        <MenuDivider />
                        <MenuButtonBold />
                        <MenuButtonItalic />
                        <MenuButtonUnderline />
                        <MenuButtonStrikethrough />
                        <MenuButtonHighlightColor />
                        <MenuDivider />
                        <MenuButtonBulletedList />
                        <MenuButtonOrderedList />
                        <MenuDivider />
                        <MenuButtonAlignLeft />
                        <MenuButtonAlignCenter />
                        <MenuButtonAlignRight />
                        <MenuDivider />
                        <MenuButtonSubscript />
                        <MenuButtonSuperscript />
                        <MenuDivider />
                        <MenuButtonHorizontalRule />
                        <MenuDivider />
                      </MenuControlsContainer>
                    )}
                  />
                </FormControl>
              </form>
            </FormProvider>

            <Box
              sx={{
                p: 0,
                mt: "auto",
              }}
            >
              <Divider />
              <DialogActions>
                <ButtonGroup
                  variant="solid"
                  aria-label="button group"
                  sx={{
                    "--ButtonGroup-separatorColor": "none !important",
                    "& > span": {
                      zIndex: 3,
                      background:
                        "linear-gradient(to top, transparent, rgba(255 255 255 / 0.6), transparent)",
                    },
                  }}
                >
                  <Button color="neutral">Save as Draft</Button>
                  <Divider />
                  <Button color="success">Publish Notice</Button>
                </ButtonGroup>
                <IconButton
                  onClick={() => setOpenAttachmentModal(true)}
                  variant="outlined"
                  color="primary"
                >
                  <FilePresentIcon />
                </IconButton>
              </DialogActions>
            </Box>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </Suspense>
  );
}

const FileSchema = z.object({
  download: z.string(),
  filename: z.string(),
  filetype: z.string(),
  filepath: z.string(),
});
export type FileData = z.infer<typeof FileSchema>;

export const CreateNoticeSchema = z.object({
  title: z.string().min(1, {
    message: "title is required",
  }),
  isPublished: z.enum(["true", "false"]).default("false"),
  files: z.array(FileSchema).default([]),
});

export type CreateNoticeFormData = z.infer<typeof CreateNoticeSchema>;

export type ValidFieldNames = "title" | "content" | "isPublished";

const top100Films: readonly FilmOptionType[] = [
  { title: "The Shawshank Redemption", year: 1994 },
  { title: "The Godfather", year: 1972 },
  { title: "The Godfather: Part II", year: 1974 },
  { title: "The Dark Knight", year: 2008 },
  { title: "12 Angry Men", year: 1957 },
  { title: "Schindler's List", year: 1993 },
  { title: "Pulp Fiction", year: 1994 },
  {
    title: "The Lord of the Rings: The Return of the King",
    year: 2003,
  },
];
