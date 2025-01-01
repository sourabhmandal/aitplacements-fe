import jwt from "jsonwebtoken";

export interface JWTClaims {
  sub: string;
  iss: string;
  version: number;
  client_id: string;
  origin_jti: string;
  token_use: string;
  scope: string;
  auth_time: number;
  exp: number;
  iat: number;
  jti: string;
  username: string;
}

// Define a secret key for signing and verifying JWT
const SECRET_KEY = process.env.SECRET_KEY || "default_secret_key"; // Replace with a secure key in .env

/**
 * Decrypts the session JWT
 * @param token - The JWT string
 * @returns Decoded session object or null if verification fails
 */
export async function decrypt(
  token: string | undefined
): Promise<JWTClaims | null> {
  if (!token) return null;

  try {
    // Verify and decode the JWT
    const decoded = jwt.verify(token, SECRET_KEY) as JWTClaims;
    return decoded;
  } catch (error) {
    console.error("Failed to verify JWT:", error);
    return null;
  }
}

/**
 * Encrypts a session object into a JWT string
 * @param session - The session object to encrypt
 * @returns The signed JWT string
 */
export async function encrypt(session: JWTClaims): Promise<string> {
  try {
    // Sign the session object into a JWT
    const token = jwt.sign(session, SECRET_KEY, {
      expiresIn: "1h", // Token expiration time
    });
    return token;
  } catch (error) {
    console.error("Failed to sign JWT:", error);
    throw error;
  }
}
