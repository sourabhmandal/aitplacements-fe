import NextAuth from "next-auth";
import Cognito from "next-auth/providers/cognito";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Cognito({
      name: "cognito",
      clientId: process.env.AUTH_COGNITO_CLIENT_ID,
      clientSecret: process.env.AUTH_COGNITO_CLIENT_SECRET,
      jwks_endpoint: process.env.AUTH_COGNITO_JWKS,
      redirectProxyUrl: process.env.AUTH_COGNITO_REDIRECT_PROXY_URL,
      issuer: process.env.AUTH_COGNITO_ISSUER,
    }),
  ],
});
