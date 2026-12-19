import "server-only";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

// The one admin check used everywhere. Fails closed: if ADMIN_EMAIL is unset, nobody is admin
// (a plain `user.email === process.env.ADMIN_EMAIL` is true when both are undefined).
export function isAdminEmail(email: string | null | undefined): boolean {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail || !email) return false;
  return email.trim().toLowerCase() === adminEmail;
}

export async function getAdminUser() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  return user && isAdminEmail(user.email) ? user : null;
}
