import { signIn } from "@/auth";
import { Box, Button } from "@mui/joy";
import { AppClient } from "./page.client";
export default function Home() {
  return (
    <div>
      <Box sx={{ textAlign: "center", p: 3 }}>
        <h1>Persistent Theme with Redux</h1>
        <form
          action={async () => {
            "use server";
            await signIn("cognito");
          }}
        >
          <Button type="submit">Signin with Google</Button>
        </form>
      </Box>
      <AppClient />
    </div>
  );
}
