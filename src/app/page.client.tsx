"use client";

import ColorSchemeToggle from "@/components/home/ColorSchemeToggle";
import { Button } from "@mui/joy";
import { CssVarsProvider as JoyCssVarsProvider } from "@mui/joy/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  THEME_ID as MATERIAL_THEME_ID,
  ThemeProvider as MaterialCssVarsProvider,
  extendTheme as materialExtendTheme,
} from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
export const AppClient = () => {
  const [hydrated, setHydrated] = useState(false);
  const materialTheme = materialExtendTheme();
  const router = useRouter();

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null; // Prevent server-rendered mismatch.

  return (
    <MaterialCssVarsProvider theme={{ [MATERIAL_THEME_ID]: materialTheme }}>
      <JoyCssVarsProvider>
        <CssBaseline enableColorScheme />
        <Button
          onClick={() => {
            console.log(
              `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/auth/login`
            );
            router.push(
              `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/auth/login`
            );
          }}
        >
          Signin with Google
        </Button>
        <ColorSchemeToggle />
      </JoyCssVarsProvider>
    </MaterialCssVarsProvider>
  );
};
