import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/app/login/components/session";

const protectedRoutes = ["/adminDesk"];
const publicRoutes = ["/login", "/register"];

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.includes(path);
  const isPublicRoute = publicRoutes.includes(path);

  const sessionToken = req.cookies.get("session")?.value;
  const session = await decrypt(sessionToken);

  console.log("🔍 Path:", path);
  console.log("🔐 Session:", session);

  // Redirect unauthenticated users away from protected routes
  if (isProtectedRoute && !session?.id_user) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Redirect if user is not admin trying to access admin route
  if (path === "/adminDesk" && !session?.is_admin) {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  // Redirect logged-in users away from login/register to correct dashboard
  if (isPublicRoute && session?.id_user) {
    const target = session.is_admin ? "/adminDesk" : "/userDesk";
    return NextResponse.redirect(new URL(target, req.url));
  }
 console.log("Middleware running on path:", req.nextUrl.pathname);
  return NextResponse.next();
}
