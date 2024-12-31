import { Box, Typography } from "@mui/joy";

export default function Home() {
  // check if the user is already logged in
  // access token is stored in the local storage
  const accessToken = localStorage.getItem("AccessToken");
  if (accessToken) {
    // redirect to the dashboard page
    window.location.href = "/home";
  } else {
    // rediret to the root
    window.location.href = "/";
  }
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
