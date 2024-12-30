"use client";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import EditNoteIcon from "@mui/icons-material/EditNote";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import { Box, Breadcrumbs, Button, Link, Typography } from "@mui/joy";
import { CssVarsProvider as JoyCssVarsProvider } from "@mui/joy/styles";
import CssBaseline from "@mui/material/CssBaseline";
import {
  THEME_ID as MATERIAL_THEME_ID,
  ThemeProvider as MaterialCssVarsProvider,
  extendTheme as materialExtendTheme,
} from "@mui/material/styles";
import { useEffect, useState } from "react";
import Header from "../../components/home/Header";
import NoticeTable from "../../components/home/NoticeTable";
import Sidebar from "../../components/home/Sidebar";
import { TiptapRTE } from "../../components/rte/TiptapRTE";

export default function DashboardClientPage() {
  const [open, setOpen] = useState(false);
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
        <Box sx={{ display: "flex", minHeight: "100dvh" }}>
          <Header />
          <Sidebar />
          <Box
            component="main"
            className="MainContent"
            sx={{
              px: { xs: 1 },
              pb: 4,
              flex: 1,
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              height: "100dvh",
              gap: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: 1,
                borderColor: "divider",
                py: 1,
              }}
            >
              <Breadcrumbs
                size="sm"
                aria-label="breadcrumbs"
                separator={<ChevronRightRoundedIcon fontSize="small" />}
                sx={{ pl: 0 }}
              >
                <Link
                  underline="none"
                  color="neutral"
                  href="#some-link"
                  aria-label="Home"
                >
                  <HomeRoundedIcon />
                </Link>
                <Typography
                  color="primary"
                  sx={{ fontWeight: 500, fontSize: 12 }}
                >
                  Home
                </Typography>
              </Breadcrumbs>
              <Button
                color="primary"
                startDecorator={<EditNoteIcon />}
                size="sm"
                onClick={() => setOpen(true)}
              >
                Create Notice
              </Button>
            </Box>
            <NoticeTable />
            <TiptapRTE
              open={open}
              setOpen={setOpen}
              mode="create"
              noticeId="dfsdfs"
              content="sadhja"
              files={[]}
              isPublished={false}
              noticeTitle="sdf"
            />
          </Box>
        </Box>
      </JoyCssVarsProvider>
    </MaterialCssVarsProvider>
  );
}
