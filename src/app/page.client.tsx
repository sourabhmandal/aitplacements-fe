"use client";

import ColorSchemeToggle from "@/components/home/ColorSchemeToggle";
import { CssVarsProvider as JoyCssVarsProvider } from "@mui/joy/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  THEME_ID as MATERIAL_THEME_ID,
  ThemeProvider as MaterialCssVarsProvider,
  extendTheme as materialExtendTheme,
} from "@mui/material/styles";
import { useEffect, useState } from "react";
export const AppClient = () => {
  const [hydrated, setHydrated] = useState(false);
  const materialTheme = materialExtendTheme();

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null; // Prevent server-rendered mismatch.

  return (
    <MaterialCssVarsProvider theme={{ [MATERIAL_THEME_ID]: materialTheme }}>
      <JoyCssVarsProvider>
        <CssBaseline enableColorScheme />
        <ColorSchemeToggle />
      </JoyCssVarsProvider>
    </MaterialCssVarsProvider>
  );
};
