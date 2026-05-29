# Contratos de API - FacilTrack

## POST /api/incidencias
Registra una nueva incidencia.

Body esperado:
```json
{
  "titulo": "Falla eléctrica",
  "descripcion": "No hay luz en aula",
  "edificio": "Edificio A",
  "ubicacion": "Aula 212",
  "tipo": "Eléctrico",
  "prioridad": "Alta",
  "usuarioId": 1
}
```

## GET /api/incidencias
Devuelve todas las incidencias registradas.

## GET /api/incidencias/:id
Devuelve el detalle de una incidencia.

## PATCH /api/incidencias/:id/estado
Actualiza el estado de una incidencia.

Estados permitidos:
- Pendiente
- En proceso
- Atendido
- Cerrado
