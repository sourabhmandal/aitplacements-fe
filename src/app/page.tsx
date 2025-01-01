import { Box } from "@mui/joy";
import { AppClient } from "./page.client";
export default function Home() {
  return (
    <div>
      <Box sx={{ textAlign: "center", p: 3 }}>
        <h1>Persistent Theme with Redux</h1>
      </Box>
      <AppClient />
    </div>
  );
}
