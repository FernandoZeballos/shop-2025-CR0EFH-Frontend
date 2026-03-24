import { NextResponse } from "next/server";

export async function GET() {
  try {
    const login = await fetch("http://localhost:3001/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "mama@negocio.com", password: "Mama123" }),
    });
    const loginData = await login.json();
    const token = loginData.token;
    if (!token) return NextResponse.json({ error: "No token", raw: loginData });

    const usersRes = await fetch("http://localhost:3001/api/auth/users", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const users = await usersRes.json();
    const target = users.find((u: any) => u.email === "test1@google.com");
    if (!target) return NextResponse.json({ error: "User not found" });

    const patchRes = await fetch(
      `http://localhost:3001/api/auth/users/${target.id}/toggle-status`,
      {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    const patchBody = await patchRes.text();

    return NextResponse.json({
      patchStatus: patchRes.status,
      patchRaw: patchBody,
    });
  } catch (e: any) {
    return NextResponse.json({ error: "Script error", message: e.message });
  }
}
