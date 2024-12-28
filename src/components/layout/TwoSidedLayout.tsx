import { Theme } from "@mui/joy";
import AspectRatio from "@mui/joy/AspectRatio";
import Box from "@mui/joy/Box";
import Container from "@mui/joy/Container";
import { typographyClasses } from "@mui/joy/Typography";
import { SystemStyleObject } from "@mui/system";
import * as React from "react";

interface TwoSidedLayoutProps {
  children: React.ReactNode;
  reversed?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  theme: Theme; // Explicitly pass the theme as a prop to avoid server-client issues
}

export function TwoSidedLayout({
  children,
  reversed = false,
  imageSrc = "https://images.unsplash.com/photo-1483791424735-e9ad0209eea2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=774&q=80",
  imageAlt = "Default Image",
  theme,
}: TwoSidedLayoutProps) {
  // Precompute styles based on the theme
  const themeToggleStyles: SystemStyleObject<Theme> = {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    py: 10,
    gap: 4,
    flexDirection: reversed ? "column-reverse" : "column",
    [theme.breakpoints.up(834)]: {
      flexDirection: reversed ? "row-reverse" : "row",
      gap: 6,
    },
    [theme.breakpoints.up(1199)]: {
      gap: 12,
    },
  };

  const themeNestedStyles: SystemStyleObject<Theme> = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    maxWidth: "50ch",
    textAlign: "center",
    flexShrink: 999,
    [theme.breakpoints.up(834)]: {
      minWidth: 420,
      alignItems: "flex-start",
      textAlign: "initial",
    },
    [`& .${typographyClasses.root}`]: {
      textWrap: "balance",
    },
  };

  const aspectRatioStyles = {
    minWidth: 300,
    alignSelf: "stretch",
    [theme.breakpoints.up(834)]: {
      alignSelf: "initial",
      flexGrow: 1,
      "--AspectRatio-maxHeight": "520px",
      "--AspectRatio-minHeight": "400px",
    },
    borderRadius: "sm",
    bgcolor: "background.level2",
    flexBasis: "50%",
  };

  return (
    <Container sx={themeToggleStyles}>
      <Box sx={themeNestedStyles}>{children}</Box>
      <AspectRatio
        ratio={600 / 520}
        variant="outlined"
        maxHeight={300}
        sx={aspectRatioStyles}
      >
        <img src={imageSrc} alt={imageAlt} />
      </AspectRatio>
    </Container>
  );
}
