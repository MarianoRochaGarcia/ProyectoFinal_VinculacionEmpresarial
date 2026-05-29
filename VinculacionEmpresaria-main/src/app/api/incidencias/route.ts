import { NextResponse } from "next/server";

const incidenciasDemo = [
  {
    id: 1001,
    titulo: "Falla eléctrica en Aula 212",
    estado: "Pendiente",
    edificio: "Edificio A",
    ubicacion: "Aula 212",
    tipo: "Eléctrico",
  },
];

export async function GET() {
  return NextResponse.json({ ok: true, data: incidenciasDemo });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    ok: true,
    message: "Incidencia registrada correctamente",
    data: { id: Date.now(), estado: "Pendiente", ...body },
  }, { status: 201 });
}
