import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.correo || !body.password) {
    return NextResponse.json({ ok: false, message: "Credenciales incompletas" }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    usuario: {
      id: 1,
      nombre: "ADMIN_USER",
      correo: body.correo,
      rol: "ADMIN",
    },
  });
}
