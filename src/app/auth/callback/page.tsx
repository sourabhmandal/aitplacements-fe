import { Box, Typography } from "@mui/joy";
import { cookies } from "next/headers";

export default async function Home() {
  // Access localStorage here
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  if (accessToken) {
    alert("Access Token: " + accessToken);
    if (accessToken) {
      // redirect to the dashboard page
      window.location.href = "/home";
    } else {
      // rediret to the root
      window.location.href = "/";
    }
  }
  if (typeof window !== "undefined") return <></>;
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
      </Box>
    </div>
  );
}
