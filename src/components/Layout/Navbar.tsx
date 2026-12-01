"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Clock, MapPin, Menu, X, Zap } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import ModelImage from "@/components/Modelos/ModelImage";
import { CARROCERIAS, MODELOS, MOTORES, TOTAL_VERSIONES, type Carroceria, type Motor } from "@/data/modelos";
import { HORARIO_CORTO, SUCURSALES } from "@/data/sucursales";

const links = [
  { title: "Nosotros", href: "/nosotros" },
  { title: "Postventa", href: "/post-venta" },
  { title: "Grupo Pueble", href: "/Grupo-Pueble" },
  { title: "Contacto", href: "/contacto" },
  { title: "Denuncias", href: "/denuncias" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [modelsOpen, setModelsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar el menú de modelos al cambiar de página.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setModelsOpen(false);
  }

  useEffect(() => {
    if (!modelsOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModelsOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modelsOpen]);

  const solid = scrolled || modelsOpen;

  return (
    <>
      {/* Barra superior: horario y sucursales */}
      <div id="top" className="hidden items-center justify-between bg-[#0b0d11] px-6 py-2 text-xs text-gray-400 md:flex lg:px-16">
        <span className="inline-flex items-center gap-1.5">
          <Clock size={13} aria-hidden />
          {HORARIO_CORTO}
        </span>
        <div className="group relative">
          <button className="inline-flex items-center gap-1.5 transition-colors hover:text-white" aria-haspopup="true">
            <MapPin size={13} aria-hidden />
            Nuestras sucursales
            <ChevronDown size={12} className="transition-transform group-hover:rotate-180" />
          </button>
          <div className="invisible absolute right-0 top-full z-[60] w-64 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#191d24] py-1.5 shadow-xl shadow-black/40">
              {SUCURSALES.map((s) => (
                <a
                  key={s.slug}
                  href={s.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 px-4 py-2.5 text-sm transition-colors hover:bg-white/[0.05]"
                >
                  <MapPin size={14} className="mt-0.5 shrink-0 text-gray-500" />
                  <span>
                    <span className="block text-white">{s.nombre.replace("UB Motors ", "")}</span>
                    <span className="block text-xs text-gray-400">{s.direccion}</span>
                  </span>
                </a>
              ))}
              <p className="border-t border-white/[0.08] px-4 pb-1.5 pt-2.5 text-xs text-gray-500">{HORARIO_CORTO}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <nav
        className={`fixed left-0 z-50 w-full transition-[background-color,top,border-color] duration-200 ${
          solid ? "top-0 border-b border-white/[0.08] bg-[#0b0d11]" : "top-0 border-b border-transparent bg-transparent md:top-8"
        }`}
      >
        <div className="flex h-16 items-center gap-8 px-6 text-sm text-white lg:px-16">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="UB Motors, inicio">
            <Image src="/Logos/audi.svg" alt="Audi" width={80} height={28} className="h-8 w-20 object-cover brightness-0 invert md:h-9 md:w-24" priority />
            <span className="hidden h-5 w-px bg-white/30 lg:block" aria-hidden />
            <span className="hidden text-white/80 lg:block">UB Motors</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <button
              onClick={() => setModelsOpen((v) => !v)}
              aria-expanded={modelsOpen}
              aria-controls="menu-modelos"
              className={`py-5 transition-colors hover:text-white ${modelsOpen ? "text-white" : "text-white/85"}`}
            >
              Modelos
            </button>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`py-5 transition-colors hover:text-white ${pathname === l.href ? "text-white" : "text-white/85"}`}
              >
                {l.title}
              </Link>
            ))}
          </div>

          <div className="ml-auto md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button className="rounded-lg p-2 hover:bg-white/10" aria-label="Abrir menú">
                  <Menu className="size-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full border-none bg-[#101319] p-0 text-white">
                <SheetTitle className="sr-only">Menú</SheetTitle>
                <MobileMenu close={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {modelsOpen && <ModelsFlyout close={() => setModelsOpen(false)} />}
      </nav>
    </>
  );
}

type Filtro = Motor | Carroceria | string;

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-lg px-3 py-2 text-sm transition-colors ${
        active ? "bg-white text-[#101319]" : "bg-white/[0.06] text-white hover:bg-white/[0.12]"
      }`}
    >
      {children}
    </button>
  );
}

// Menú de modelos al estilo audi.com.ar: filtros a la izquierda, grilla a la derecha.
function ModelsFlyout({ close }: { close: () => void }) {
  const [activos, setActivos] = useState<Filtro[]>([]);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus();
  }, []);

  const toggle = (f: Filtro) => setActivos((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));

  const resultados = useMemo(() => {
    const motores = activos.filter((f) => (MOTORES as string[]).includes(f));
    const carrocerias = activos.filter((f) => (CARROCERIAS as string[]).includes(f));
    const modelos = activos.filter((f) => MODELOS.some((m) => m.slug === f));
    return MODELOS.filter((m) => modelos.length === 0 || modelos.includes(m.slug))
      .map((m) => ({
        modelo: m,
        versiones: m.versiones.filter(
          (v) =>
            (motores.length === 0 || motores.includes(v.motor)) &&
            (carrocerias.length === 0 || carrocerias.includes(v.carroceria)),
        ),
      }))
      .filter((r) => r.versiones.length > 0);
  }, [activos]);

  const total = resultados.reduce((n, r) => n + r.versiones.length, 0);

  return (
    <>
      <div className="fixed inset-0 top-16 -z-10 bg-black/60" onClick={close} aria-hidden />
      <div
        id="menu-modelos"
        ref={panel}
        tabIndex={-1}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/[0.08] bg-[#101319] text-white outline-none"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-10 px-6 py-10 lg:grid-cols-[240px_1fr] lg:px-16">
          <aside className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {MOTORES.map((m) => (
                <Chip key={m} active={activos.includes(m)} onClick={() => toggle(m)}>
                  {m === "Eléctrico" ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Zap size={14} aria-hidden />
                      Eléctricos
                    </span>
                  ) : (
                    m
                  )}
                </Chip>
              ))}
            </div>
            <div>
              <p className="mb-2 text-sm text-gray-400">Modelos</p>
              <div className="flex flex-wrap gap-2">
                {MODELOS.map((m) => (
                  <Chip key={m.slug} active={activos.includes(m.slug)} onClick={() => toggle(m.slug)}>
                    {m.nombre}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm text-gray-400">Carrocería</p>
              <div className="flex flex-wrap gap-2">
                {CARROCERIAS.map((c) => (
                  <Chip key={c} active={activos.includes(c)} onClick={() => toggle(c)}>
                    {c}
                  </Chip>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 pt-2 text-sm">
              {activos.length > 0 && (
                <button onClick={() => setActivos([])} className="text-gray-400 underline-offset-4 hover:text-white hover:underline">
                  Restablecer filtros
                </button>
              )}
              <Link href="/modelos" onClick={close} className="border-b border-white/60 pb-0.5 hover:border-white">
                Ver todos los modelos
              </Link>
            </div>
          </aside>

          <div>
            <p className="mb-4 text-sm text-gray-400">
              {activos.length === 0 ? "Todos los modelos" : "Resultados"} ({total || 0}
              {activos.length === 0 ? "" : ` de ${TOTAL_VERSIONES}`})
            </p>
            {resultados.length === 0 ? (
              <p className="rounded-2xl border border-white/10 p-8 text-gray-400">No hay modelos con esa combinación.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
                {resultados.map(({ modelo, versiones }) => (
                  <Link
                    key={modelo.slug}
                    href={`/modelos/${modelo.slug}`}
                    onClick={close}
                    className="group flex flex-col rounded-2xl border border-white/10 bg-[#1a1e25] p-5 transition-colors hover:border-white/25 hover:bg-[#20252d]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-xl text-gray-200">{modelo.nombre}</span>
                      {versiones.some((v) => v.motor === "Eléctrico") && (
                        <span className="rounded-md bg-white/[0.08] p-1.5 text-gray-300" title="100% eléctrico">
                          <Zap size={14} aria-label="Eléctrico" />
                        </span>
                      )}
                    </div>
                    <div className="relative my-3 h-24 md:h-28">
                      <ModelImage modelo={modelo} sizes="240px" />
                    </div>
                    <div className="mt-auto flex items-center justify-between text-sm text-gray-400">
                      <span>
                        {versiones.length} {versiones.length === 1 ? "versión" : "versiones"}
                      </span>
                      <ChevronRight size={16} className="transition-colors group-hover:text-white" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function MobileMenu({ close }: { close: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
        <Link href="/" onClick={close} aria-label="Inicio">
          <Image src="/Logos/audi.svg" alt="Audi" width={80} height={28} className="h-8 w-20 object-cover brightness-0 invert" />
        </Link>
        <button onClick={close} className="rounded-lg p-2 hover:bg-white/10" aria-label="Cerrar menú">
          <X className="size-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <p className="px-6 pb-2 pt-6 text-sm text-gray-400">Modelos</p>
        <div className="grid grid-cols-2 gap-2 px-6">
          {MODELOS.map((m) => (
            <Link
              key={m.slug}
              href={`/modelos/${m.slug}`}
              onClick={close}
              className="rounded-xl border border-white/10 bg-[#1a1e25] p-3"
            >
              <span className="text-base">{m.nombre}</span>
              <span className="relative mt-1 block h-14">
                <ModelImage modelo={m} sizes="160px" />
              </span>
            </Link>
          ))}
        </div>
        <nav className="mt-6 border-t border-white/[0.08]">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4 text-base hover:bg-white/[0.04]"
            >
              {l.title}
              <ChevronRight size={18} className="text-gray-500" />
            </Link>
          ))}
        </nav>
        <div className="space-y-1 px-6 py-6 text-sm text-gray-400">
          {SUCURSALES.map((s) => (
            <p key={s.slug}>
              {s.nombre.replace("UB Motors ", "")} · {s.direccion}
            </p>
          ))}
          <p className="pt-2">{HORARIO_CORTO}</p>
        </div>
      </div>
    </div>
  );
}
