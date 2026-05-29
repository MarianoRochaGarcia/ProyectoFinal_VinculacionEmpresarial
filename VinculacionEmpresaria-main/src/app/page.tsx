"use client";

import { useEffect, useMemo, useState } from "react";

type Estado = "Pendiente" | "En proceso" | "Atendido" | "Cerrado";
type Prioridad = "Baja" | "Media" | "Alta" | "Crítica";
type Tipo = "Eléctrico" | "Red" | "Infraestructura" | "Mobiliario" | "Seguridad" | "Otro";

type Incidencia = {
  id: number;
  titulo: string;
  reportero: string;
  correo: string;
  fecha: string;
  edificio: string;
  ubicacion: string;
  tipo: Tipo;
  prioridad: Prioridad;
  estado: Estado;
  descripcion: string;
  tecnico: string;
  resolucion: string;
  historial: string[];
};

type FormData = {
  reportero: string;
  correo: string;
  titulo: string;
  fecha: string;
  edificio: string;
  ubicacion: string;
  tipo: Tipo;
  prioridad: Prioridad;
  descripcion: string;
};

const incidenciasBase: Incidencia[] = [
  {
    id: 1001,
    titulo: "Falla eléctrica en Aula 212",
    reportero: "Alejandro Ramírez",
    correo: "alejandro@fesa.mx",
    fecha: "2026-05-08",
    edificio: "Edificio A",
    ubicacion: "Aula 212",
    tipo: "Eléctrico",
    prioridad: "Alta",
    estado: "Pendiente",
    descripcion: "No hay luz en el aula y no se puede utilizar el proyector para clase.",
    tecnico: "Sin asignar",
    resolucion: "Pendiente de diagnóstico técnico.",
    historial: ["08:10 - Incidencia registrada", "08:15 - Se notificó al área de mantenimiento"],
  },
  {
    id: 1002,
    titulo: "Falla de red en laboratorio",
    reportero: "Mariano Rocha",
    correo: "mariano@fesa.mx",
    fecha: "2026-05-08",
    edificio: "Edificio B",
    ubicacion: "Laboratorio 3",
    tipo: "Red",
    prioridad: "Media",
    estado: "En proceso",
    descripcion: "Los equipos del laboratorio no tienen conexión estable a internet.",
    tecnico: "Soporte TI",
    resolucion: "Se revisa switch de acceso y cableado estructurado.",
    historial: ["09:00 - Reporte recibido", "09:35 - Asignado a Soporte TI", "10:20 - Diagnóstico en proceso"],
  },
  {
    id: 1003,
    titulo: "Butacas dañadas",
    reportero: "Pía Ramírez",
    correo: "pia@fesa.mx",
    fecha: "2026-05-07",
    edificio: "Edificio C",
    ubicacion: "Aula 108",
    tipo: "Mobiliario",
    prioridad: "Baja",
    estado: "Atendido",
    descripcion: "Tres butacas se encuentran flojas y representan riesgo para alumnos.",
    tecnico: "Mantenimiento general",
    resolucion: "Se repararon las butacas y se verificó el mobiliario restante.",
    historial: ["11:00 - Incidencia registrada", "12:40 - Reparación completada", "13:00 - Estado cambiado a Atendido"],
  },
];

const estadoClase: Record<Estado, string> = {
  Pendiente: "bg-amber-100 text-amber-700 border-amber-200",
  "En proceso": "bg-blue-100 text-blue-700 border-blue-200",
  Atendido: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Cerrado: "bg-zinc-200 text-zinc-700 border-zinc-300",
};

const prioridadClase: Record<Prioridad, string> = {
  Baja: "bg-slate-100 text-slate-700",
  Media: "bg-sky-100 text-sky-700",
  Alta: "bg-orange-100 text-orange-700",
  Crítica: "bg-red-100 text-red-700",
};

const tipos: Tipo[] = ["Eléctrico", "Red", "Infraestructura", "Mobiliario", "Seguridad", "Otro"];
const prioridades: Prioridad[] = ["Baja", "Media", "Alta", "Crítica"];
const estados: Estado[] = ["Pendiente", "En proceso", "Atendido", "Cerrado"];

export default function Home() {
  const [logueado, setLogueado] = useState(false);
  const [vista, setVista] = useState<"dashboard" | "registro" | "detalle" | "arquitectura">("dashboard");
  const [incidencias, setIncidencias] = useState<Incidencia[]>(() => {
    if (typeof window === "undefined") return incidenciasBase;
    try {
      const cache = window.localStorage.getItem("faciltrack-incidencias");
      if (cache) return JSON.parse(cache) as Incidencia[];
    } catch { /* ignore */ }
    return incidenciasBase;
  });
  const [seleccionada, setSeleccionada] = useState<Incidencia>(() => {
    if (typeof window === "undefined") return incidenciasBase[0];
    try {
      const cache = window.localStorage.getItem("faciltrack-incidencias");
      if (cache) {
        const datos = JSON.parse(cache) as Incidencia[];
        return datos[0] ?? incidenciasBase[0];
      }
    } catch { /* ignore */ }
    return incidenciasBase[0];
  });
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState<"Todos" | Estado>("Todos");
  const [mensaje, setMensaje] = useState("Sistema cargado en modo demostración local.");

  const [form, setForm] = useState<FormData>({
    reportero: "",
    correo: "",
    titulo: "",
    fecha: "2026-05-08",
    edificio: "Edificio A",
    ubicacion: "",
    tipo: "Eléctrico" as Tipo,
    prioridad: "Media" as Prioridad,
    descripcion: "",
  });



  useEffect(() => {
    window.localStorage.setItem("faciltrack-incidencias", JSON.stringify(incidencias));
  }, [incidencias]);

  const filtradas = useMemo(() => {
    return incidencias.filter((item) => {
      const coincideTexto = `${item.titulo} ${item.reportero} ${item.edificio} ${item.ubicacion} ${item.tipo}`
        .toLowerCase()
        .includes(busqueda.toLowerCase());
      const coincideEstado = filtroEstado === "Todos" || item.estado === filtroEstado;
      return coincideTexto && coincideEstado;
    });
  }, [incidencias, busqueda, filtroEstado]);

  const resumen = useMemo(() => ({
    total: incidencias.length,
    pendientes: incidencias.filter((i) => i.estado === "Pendiente").length,
    proceso: incidencias.filter((i) => i.estado === "En proceso").length,
    atendidas: incidencias.filter((i) => i.estado === "Atendido" || i.estado === "Cerrado").length,
  }), [incidencias]);

  const crearIncidencia = () => {
    if (!form.reportero || !form.titulo || !form.ubicacion || !form.descripcion) {
      setMensaje("Faltan campos obligatorios para registrar la incidencia.");
      return;
    }
    const nueva: Incidencia = {
      id: Math.max(...incidencias.map((i) => i.id), 1000) + 1,
      ...form,
      estado: "Pendiente",
      tecnico: "Sin asignar",
      resolucion: "La incidencia fue registrada y queda pendiente de revisión.",
      historial: ["Registro inicial creado", "Estado inicial: Pendiente"],
    };
    setIncidencias([nueva, ...incidencias]);
    setSeleccionada(nueva);
    setVista("detalle");
    setMensaje("Incidencia registrada correctamente en el módulo de registro.");
    setForm({ reportero: "", correo: "", titulo: "", fecha: "2026-05-08", edificio: "Edificio A", ubicacion: "", tipo: "Eléctrico", prioridad: "Media", descripcion: "" });
  };

  const cambiarEstado = (id: number, estado: Estado) => {
    const actualizadas = incidencias.map((i) => {
      if (i.id !== id) return i;
      const actualizado = {
        ...i,
        estado,
        tecnico: i.tecnico === "Sin asignar" ? "Área de soporte" : i.tecnico,
        resolucion: estado === "Atendido" || estado === "Cerrado" ? "Se atendió la incidencia y se actualizó el seguimiento." : i.resolucion,
        historial: [...i.historial, `Cambio de estado a: ${estado}`],
      };
      setSeleccionada(actualizado);
      return actualizado;
    });
    setIncidencias(actualizadas);
    setMensaje(`Incidencia #${id} actualizada a ${estado}.`);
  };

  if (!logueado) {
    return <Login onLogin={() => setLogueado(true)} />;
  }

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <aside className="fixed left-0 top-0 hidden h-full w-72 border-r border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur lg:block">
        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-2xl text-white shadow-lg shadow-emerald-200">F</div>
          <div>
            <h1 className="text-xl font-black tracking-tight">FacilTrack</h1>
            <p className="text-xs font-semibold uppercase text-slate-400">Sistema de incidencias</p>
          </div>
        </div>
        <nav className="space-y-3">
          <BotonMenu activo={vista === "dashboard"} texto="Dashboard general" icono="▦" onClick={() => setVista("dashboard")} />
          <BotonMenu activo={vista === "registro"} texto="Levantar reporte" icono="＋" onClick={() => setVista("registro")} />
          <BotonMenu activo={vista === "detalle"} texto="Detalle y seguimiento" icono="◉" onClick={() => setVista("detalle")} />
          <BotonMenu activo={vista === "arquitectura"} texto="Arquitectura Docker" icono="⬡" onClick={() => setVista("arquitectura")} />
        </nav>
        <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-slate-900 p-5 text-white">
          <p className="text-xs uppercase text-slate-300">Sesión activa</p>
          <p className="mt-1 font-bold">ADMIN_USER</p>
          <p className="mt-3 text-xs text-slate-300">Microservicios: registro, dashboard, detalle y base de datos.</p>
        </div>
      </aside>

      <section className="lg:ml-72">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Gestión administrativa y seguimiento</p>
            <h2 className="text-2xl font-black">Proyecto individual con microservicios</h2>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Buscar incidencia..." />
            <button onClick={() => setLogueado(false)} className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white">Cerrar sesión</button>
          </div>
        </header>

        <div className="p-6 xl:p-10">
          <div className="mb-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{mensaje}</div>

          {vista === "dashboard" && (
            <Dashboard resumen={resumen} incidencias={filtradas} filtroEstado={filtroEstado} setFiltroEstado={setFiltroEstado} setVista={setVista} setSeleccionada={setSeleccionada} cambiarEstado={cambiarEstado} />
          )}

          {vista === "registro" && (
            <Registro form={form} setForm={setForm} crearIncidencia={crearIncidencia} />
          )}

          {vista === "detalle" && (
            <Detalle incidencia={seleccionada} cambiarEstado={cambiarEstado} />
          )}

          {vista === "arquitectura" && <Arquitectura />}
        </div>
      </section>
    </main>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [correo, setCorreo] = useState("admin@faciltrack.mx");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top_left,#dcfce7,transparent_35%),linear-gradient(135deg,#f8fafc,#eef2ff)] p-6">
      <section className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-2">
        <div className="bg-slate-950 p-10 text-white">
          <div className="mb-20 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500 text-3xl font-black">F</div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">FacilTrack</p>
          <h1 className="text-5xl font-black leading-tight">Sistema de Gestión de Incidencias</h1>
          <p className="mt-6 max-w-md text-slate-300">Aplicación desarrollada para registrar, consultar y dar seguimiento a reportes administrativos mediante módulos separados y despliegue con Docker.</p>
          <div className="mt-10 grid grid-cols-3 gap-3 text-center text-xs font-bold uppercase text-slate-300">
            <span className="rounded-2xl bg-white/10 p-4">Login</span>
            <span className="rounded-2xl bg-white/10 p-4">Reportes</span>
            <span className="rounded-2xl bg-white/10 p-4">Dashboard</span>
          </div>
        </div>
        <div className="p-10">
          <h2 className="text-3xl font-black">Inicio de sesión</h2>
          <p className="mt-2 text-sm text-slate-500">Usuario demo: admin@faciltrack.mx / 123456</p>
          <label className="mt-8 block text-sm font-bold text-slate-600">Correo institucional</label>
          <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-4 outline-none focus:border-emerald-400" value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <label className="mt-5 block text-sm font-bold text-slate-600">Contraseña</label>
          <input type="password" className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-4 outline-none focus:border-emerald-400" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600">{error}</p>}
          <button onClick={() => correo && password ? onLogin() : setError("Captura tus credenciales.")} className="mt-8 w-full rounded-2xl bg-emerald-500 px-6 py-4 font-black text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600">Ingresar al sistema</button>
        </div>
      </section>
    </main>
  );
}

function BotonMenu({ activo, texto, icono, onClick }: { activo: boolean; texto: string; icono: string; onClick: () => void }) {
  return <button onClick={onClick} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${activo ? "bg-emerald-50 text-emerald-700" : "text-slate-500 hover:bg-slate-50"}`}><span>{icono}</span>{texto}</button>;
}

function Kpi({ titulo, valor, detalle, color }: { titulo: string; valor: number; detalle: string; color: string }) {
  return <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><div className={`mb-5 h-1.5 w-24 rounded-full ${color}`} /><p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{titulo}</p><p className="mt-4 text-5xl font-black">{valor}</p><p className="mt-3 text-sm font-bold text-slate-500">{detalle}</p></div>;
}

function Dashboard(props: { resumen: { total: number; pendientes: number; proceso: number; atendidas: number }; incidencias: Incidencia[]; filtroEstado: "Todos" | Estado; setFiltroEstado: (e: "Todos" | Estado) => void; setVista: (v: "dashboard" | "registro" | "detalle" | "arquitectura") => void; setSeleccionada: (i: Incidencia) => void; cambiarEstado: (id: number, e: Estado) => void; }) {
  return <section className="space-y-6">
    <div className="grid gap-5 md:grid-cols-4">
      <Kpi titulo="Total reportes" valor={props.resumen.total} detalle="Módulo 1: registro" color="bg-emerald-400" />
      <Kpi titulo="Pendientes" valor={props.resumen.pendientes} detalle="Requieren atención" color="bg-amber-400" />
      <Kpi titulo="En proceso" valor={props.resumen.proceso} detalle="Asignados a soporte" color="bg-blue-400" />
      <Kpi titulo="Atendidos" valor={props.resumen.atendidas} detalle="Cerrados o resueltos" color="bg-cyan-400" />
    </div>
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div><h3 className="text-xl font-black">Panel de incidencias</h3><p className="text-sm text-slate-500">Módulo 2: consulta, filtros y actualización de estados.</p></div>
        <div className="flex gap-3"><select value={props.filtroEstado} onChange={(e) => props.setFiltroEstado(e.target.value as "Todos" | Estado)} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold"><option>Todos</option>{estados.map(e => <option key={e}>{e}</option>)}</select><button onClick={() => props.setVista("registro")} className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-black text-white">+ Levantar nuevo reporte</button></div>
      </div>
      <div className="overflow-x-auto"><table className="w-full min-w-[850px] border-collapse text-sm"><thead><tr className="border-b text-left text-xs uppercase tracking-[0.2em] text-slate-400"><th className="py-4">Fecha</th><th>Reportero</th><th>Ubicación y tipo</th><th>Prioridad</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>{props.incidencias.map((item) => <tr key={item.id} className="border-b border-slate-100"><td className="py-4 font-bold">{item.fecha}</td><td><p className="font-black">{item.reportero}</p><p className="text-xs text-slate-400">{item.correo || "sin correo"}</p></td><td><p className="font-bold">{item.ubicacion} - {item.edificio}</p><p className="text-xs text-slate-500">{item.tipo}</p></td><td><span className={`rounded-full px-3 py-1 text-xs font-black ${prioridadClase[item.prioridad]}`}>{item.prioridad}</span></td><td><select value={item.estado} onChange={(e) => props.cambiarEstado(item.id, e.target.value as Estado)} className={`rounded-full border px-3 py-2 text-xs font-black ${estadoClase[item.estado]}`}>{estados.map(e => <option key={e}>{e}</option>)}</select></td><td><button onClick={() => { props.setSeleccionada(item); props.setVista("detalle"); }} className="rounded-xl border border-slate-200 px-4 py-2 font-bold hover:bg-slate-50">Ver detalle</button></td></tr>)}</tbody></table></div>
    </div>
  </section>;
}

function Registro({ form, setForm, crearIncidencia }: { form: FormData; setForm: (f: FormData) => void; crearIncidencia: () => void }) {
  return <section className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"><h3 className="text-2xl font-black">Levantar nuevo reporte</h3><p className="mt-1 text-sm text-slate-500">Módulo 1: login, formulario y registro de incidencias.</p><div className="mt-8 grid gap-5 md:grid-cols-2"><Campo label="Reportero *" value={form.reportero} onChange={(v) => setForm({ ...form, reportero: v })} placeholder="Nombre completo" /><Campo label="Correo" value={form.correo} onChange={(v) => setForm({ ...form, correo: v })} placeholder="correo@institucion.mx" /><Campo label="Título *" value={form.titulo} onChange={(v) => setForm({ ...form, titulo: v })} placeholder="Ej. No hay luz" /><Campo label="Fecha *" type="date" value={form.fecha} onChange={(v) => setForm({ ...form, fecha: v })} /><Select label="Edificio *" value={form.edificio} onChange={(v) => setForm({ ...form, edificio: v })} opciones={["Edificio A", "Edificio B", "Edificio C", "Biblioteca", "Laboratorio"]} /><Campo label="Ubicación / Aula *" value={form.ubicacion} onChange={(v) => setForm({ ...form, ubicacion: v })} placeholder="Ej. Aula 212" /><Select label="Tipo de incidencia *" value={form.tipo} onChange={(v) => setForm({ ...form, tipo: v as Tipo })} opciones={tipos} /><Select label="Prioridad" value={form.prioridad} onChange={(v) => setForm({ ...form, prioridad: v as Prioridad })} opciones={prioridades} /></div><label className="mt-5 block text-sm font-black uppercase text-slate-500">Descripción del problema *</label><textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} className="mt-2 h-36 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400" placeholder="Describe la incidencia con detalle..." /><div className="mt-6 flex justify-end gap-3"><button className="rounded-2xl bg-slate-100 px-6 py-3 font-black text-slate-600">Guardar borrador</button><button onClick={crearIncidencia} className="rounded-2xl bg-emerald-500 px-6 py-3 font-black text-white shadow-lg shadow-emerald-100">Registrar reporte</button></div></section>;
}

function Campo({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) { return <label className="block"><span className="text-sm font-black uppercase text-slate-500">{label}</span><input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400" /></label>; }
function Select({ label, value, onChange, opciones }: { label: string; value: string; onChange: (v: string) => void; opciones: string[] }) { return <label className="block"><span className="text-sm font-black uppercase text-slate-500">{label}</span><select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400">{opciones.map(o => <option key={o}>{o}</option>)}</select></label>; }

function Detalle({ incidencia, cambiarEstado }: { incidencia: Incidencia; cambiarEstado: (id: number, e: Estado) => void }) {
  return <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]"><div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"><div className="flex flex-col justify-between gap-4 md:flex-row md:items-start"><div><p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-600">Incidencia #{incidencia.id}</p><h3 className="mt-2 text-3xl font-black">{incidencia.titulo}</h3><p className="mt-2 text-slate-500">{incidencia.descripcion}</p></div><span className={`rounded-full border px-4 py-2 text-sm font-black ${estadoClase[incidencia.estado]}`}>{incidencia.estado}</span></div><div className="mt-8 grid gap-4 md:grid-cols-2"><Info label="Reportero" value={incidencia.reportero} /><Info label="Ubicación" value={`${incidencia.ubicacion} - ${incidencia.edificio}`} /><Info label="Tipo" value={incidencia.tipo} /><Info label="Prioridad" value={incidencia.prioridad} /><Info label="Técnico asignado" value={incidencia.tecnico} /><Info label="Fecha" value={incidencia.fecha} /></div><label className="mt-8 block text-sm font-black uppercase text-slate-500">Actualizar estado</label><div className="mt-3 flex flex-wrap gap-3">{estados.map(e => <button key={e} onClick={() => cambiarEstado(incidencia.id, e)} className={`rounded-2xl border px-4 py-3 text-sm font-black ${estadoClase[e]}`}>{e}</button>)}</div></div><div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"><h3 className="text-xl font-black">Historial de seguimiento</h3><div className="mt-6 space-y-4">{incidencia.historial.map((h, idx) => <div key={idx} className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-bold text-slate-700">{h}</p></div>)}</div><div className="mt-6 rounded-2xl bg-emerald-50 p-4"><p className="text-sm font-black text-emerald-800">Resolución</p><p className="mt-1 text-sm text-emerald-700">{incidencia.resolucion}</p></div></div></section>;
}
function Info({ label, value }: { label: string; value: string }) { return <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-black uppercase text-slate-400">{label}</p><p className="mt-1 font-bold">{value}</p></div>; }

function Arquitectura() {
  return <section className="space-y-6"><div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"><h3 className="text-2xl font-black">Arquitectura del sistema</h3><p className="mt-2 text-slate-500">El proyecto se plantea con 4 contenedores: base de datos, registro/login, dashboard y detalle/seguimiento.</p><div className="mt-8 grid gap-4 md:grid-cols-4"><Caja titulo="Contenedor 1" texto="PostgreSQL / persistencia" /><Caja titulo="Contenedor 2" texto="Microservicio registro y login" /><Caja titulo="Contenedor 3" texto="Microservicio dashboard" /><Caja titulo="Contenedor 4" texto="Microservicio detalle" /></div></div><pre className="overflow-x-auto rounded-3xl bg-slate-950 p-6 text-sm text-emerald-200">{`services:\n  db:\n    image: postgres:16\n  faciltrack-registro:\n    build: ./faciltrack-registro\n  faciltrack-dashboard:\n    build: ./faciltrack-dashboard\n  faciltrack-detalle:\n    build: ./faciltrack-detalle`}</pre></section>;
}
function Caja({ titulo, texto }: { titulo: string; texto: string }) { return <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5"><p className="font-black text-emerald-700">{titulo}</p><p className="mt-2 text-sm font-bold text-slate-600">{texto}</p></div>; }
