import crypto from "crypto";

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

// Define a secret key for encryption and decryption
const SECRET_KEY = process.env.SECRET_KEY || "default_secret_key"; // Replace with a secure key in .env

/**
 * Decrypts the session cookie
 * @param encryptedSession - The encrypted session string
 * @returns Decoded session object or null if decryption fails
 */
export async function decrypt(
  encryptedSession: string | undefined
): Promise<JWTClaims | null> {
  if (!encryptedSession) return null;

  try {
    // Decode the base64 string
    const decipher = crypto.createDecipheriv(
      "aes-256-cbc",
      Buffer.from(SECRET_KEY, "utf8"),
      Buffer.from(encryptedSession.slice(0, 16), "hex") // IV is first 16 characters
    );

    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encryptedSession.slice(16), "hex")),
      decipher.final(),
    ]);

    // Parse the decrypted session JSON
    return JSON.parse(decrypted.toString());
  } catch (error) {
    console.error("Failed to decrypt session:", error);
    return null;
  }
}

/**
 * Encrypts a session object into a string (optional utility)
 * @param session - The session object to encrypt
 * @returns The encrypted session string
 */
export async function encrypt(session: any): Promise<string> {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_KEY, "utf8"),
    iv
  );

  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(session)),
    cipher.final(),
  ]);

  // Prepend IV to the encrypted string
  return `${iv.toString("hex")}${encrypted.toString("hex")}`;
}
