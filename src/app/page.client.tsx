"use client";

import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import Box from "@mui/joy/Box";
import IconButton from "@mui/joy/IconButton";
import { useColorScheme } from "@mui/joy/styles";
import { useEffect, useState } from "react";

export const AppClient = () => {
  const { mode, setMode } = useColorScheme();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null; // Prevent server-rendered mismatch.

  return (
    <Box sx={{ textAlign: "center", p: 3 }}>
      <h1>Persistent Theme with Redux</h1>
      <IconButton
        data-screenshot="toggle-mode"
        size="lg"
        variant="soft"
        color="neutral"
        onClick={() => {
          setMode(mode === "light" ? "dark" : "light");
        }}
        sx={{
          position: "fixed",
          zIndex: 999,
          top: "1rem",
          right: "1rem",
          borderRadius: "50%",
          boxShadow: "sm",
        }}
      >
        {mode === "light" ? <DarkModeRoundedIcon /> : <LightModeRoundedIcon />}
      </IconButton>
    </Box>
  );
};
