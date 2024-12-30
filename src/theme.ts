import { extendTheme } from "@mui/joy/styles";

export const customTheme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          solidBg: "#007FFF",
        },
        background: {
          body: "#FFFFFF",
        },
      },
    },
    dark: {
      palette: {
        primary: {
          solidBg: "#90CAF9",
        },
        background: {
          body: "#121212",
        },
      },
    },
  },
  cssVarPrefix: "joy", // Optional, useful for custom properties
});
