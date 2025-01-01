import { Box, Typography } from "@mui/joy";
import { cookies } from "next/headers";
import CallbackPageClient from "./page.client";

export default async function CallbackPage() {
  // Access localStorage here
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("AccessToken")?.value;
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Typography level="h1">Logging You In...</Typography>
        <Typography level="h3">Please wait</Typography>
        <CallbackPageClient accessToken={accessToken} />
      </Box>
    </div>
  );
}
