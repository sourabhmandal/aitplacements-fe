"use client";

import BorderColorIcon from "@mui/icons-material/BorderColor";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import {
  Box,
  Divider,
  IconButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/joy";
import { type Editor } from "@tiptap/core";
import { FormEvent } from "react";

interface ToolbarProps {
  editor: Editor | null;
}

export function ToolBar({ editor }: ToolbarProps) {
  if (!editor) return null;

  return (
    <Box
      display="flex"
      border={1}
      padding={1}
      borderColor={"#ccc"}
      sx={{
        border: "1px solid #ccc",
        borderBottom: "none",
        borderRadius: "4px 4px 0 0",
      }}
    >
      {/* <LinkBubbleMenu editor={editor} /> */}
      <ToggleButtonGroup aria-label="text formatting" size="sm">
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor.chain().focus().toggleBold().run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <FormatBoldIcon />
        </IconButton>
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor.chain().focus().toggleItalic().run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <FormatItalicIcon />
        </IconButton>
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor.chain().focus().toggleUnderline().run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <FormatUnderlinedIcon />
        </IconButton>
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor.chain().focus().toggleHighlight().run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <BorderColorIcon />
        </IconButton>
      </ToggleButtonGroup>

      <Divider component={"hr"} orientation="vertical" />

      <ToggleButtonGroup aria-label="Headings formatting" size="sm">
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 1,
              })
              .run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <Typography level="title-lg" sx={{ fontWeight: 900 }}>
            H1
          </Typography>
        </IconButton>
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 2,
              })
              .run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <Typography level="title-lg" sx={{ fontWeight: 900 }}>
            H2
          </Typography>
        </IconButton>
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor
              .chain()
              .focus()
              .toggleHeading({
                level: 3,
              })
              .run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <Typography level="title-lg" sx={{ fontWeight: 900 }}>
            H3
          </Typography>
        </IconButton>
      </ToggleButtonGroup>

      <Divider orientation="vertical" />

      <ToggleButtonGroup aria-label="Headings formatting" size="sm">
        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor.chain().focus().toggleBulletList().run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <FormatListBulletedIcon />
        </IconButton>

        <IconButton
          color="neutral"
          variant="outlined"
          onChange={(e: FormEvent) => {
            e.preventDefault();
            editor.chain().focus().toggleOrderedList().run();
          }}
          sx={(theme) => ({
            [`&[aria-pressed="true"]`]: {
              ...theme.variants.outlinedActive.neutral,
              borderColor: theme.vars.palette.neutral.outlinedHoverBorder,
            },
          })}
        >
          <FormatListBulletedIcon />
        </IconButton>
      </ToggleButtonGroup>
    </Box>
  );
}
