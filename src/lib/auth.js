// src/lib/auth.js
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function getUserFromToken() {
  const cookieStore = await cookies(); // ← await this line
  const token = cookieStore.get("token")?.value;

  if (!token) throw new Error("Token not found");

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  return decoded; // { id, role }
}

export async function getUserFromRequest(request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) throw new Error("Token not found");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded; // { id, role }
  } catch (error) {
    throw new Error("Invalid token");
  }
}
