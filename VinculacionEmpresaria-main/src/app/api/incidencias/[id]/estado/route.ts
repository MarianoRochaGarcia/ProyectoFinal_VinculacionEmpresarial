import { NextResponse } from "next/server";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  return NextResponse.json({
    ok: true,
    message: "Estado actualizado correctamente",
    data: {
      id,
      estadoNuevo: body.estado,
      fechaActualizacion: new Date().toISOString(),
    },
  });
}
