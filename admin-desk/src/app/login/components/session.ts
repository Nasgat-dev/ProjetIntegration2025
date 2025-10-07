// app/session.ts or wherever you keep it

import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const secret = process.env.SESSION_SECRET;
if (!secret) throw new Error("SESSION_SECRET is not defined");

const key = new TextEncoder().encode(secret);

type Payload = {
  id_user: string;
  username: string
  is_admin : boolean;
  service: string;
  expiresAt: Date;
};

// Create session 
export async function createSession(id_user: string, username: string, service: string,is_admin: boolean) {
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
  const token = await encrypt({ id_user,username,is_admin, service, expiresAt });

  (await cookies()).set("session", token, {
    httpOnly: true,
    secure: true,
    path: "/",
    expires: expiresAt,
    sameSite: "strict",
  });
}

// Get session
export async function getCurrentSession() {
  const sessionCookie = (await cookies()).get("session")?.value;
  if (!sessionCookie) return null;
  return await decrypt(sessionCookie);
}

// Delete session 
export async function deleteSession() {
  (await cookies()).delete("session");
}

// Encrypt payload into JWT
async function encrypt(payload: Payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(key);
}

// Decrypt JWT into payload
export async function decrypt(session: string | undefined = "") {
  try {
    const { payload } = await jwtVerify(session, key, {
      algorithms: ["HS256"],
    });
    return payload as Payload;
  } catch (error) {
    console.error("Invalid session token", error);
    return null;
  }
}
