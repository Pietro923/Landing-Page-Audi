"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EMPRESAS } from "@/data/grupo-pueble";

// Carrusel de logos (solo siluetas blancas, sin fondo). Avanza solo sin parar y se pausa
// mientras el mouse está encima, se arrastra o se toca. Se puede arrastrar con el mouse,
// deslizar con el dedo y usar las flechas. Cada logo abre la web o el Instagram de la empresa.
// Hay tres copias de la lista para que el bucle no tenga saltos en ningún sentido.

const VELOCIDAD = 40; // px por segundo
const COPIAS = [0, 1, 2] as const;

export default function LogoMarquee() {
  const pista = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // posición real (con decimales) que acumulamos nosotros
  const pausas = useRef({ hover: false, arrastre: false, toque: false, hasta: 0 });
  const arrastre = useRef({ x: 0, inicio: 0, movido: 0 });

  const ancho = () => (pista.current ? pista.current.scrollWidth / COPIAS.length : 0);

  // Mantiene el scroll siempre dentro de la copia del medio, sin que se note el salto.
  const envolver = useCallback((valor: number) => {
    const w = ancho();
    if (!w) return valor;
    if (valor >= 2 * w) return valor - w;
    if (valor <= 0) return valor + w;
    return valor;
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    pos.current = ancho();
    el.scrollLeft = pos.current;

    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let ultimo = performance.now();

    const tick = (t: number) => {
      const dt = Math.min((t - ultimo) / 1000, 0.1);
      ultimo = t;
      const p = pausas.current;
      const pausado = reducido || p.hover || p.arrastre || p.toque || t < p.hasta;
      if (!pausado) {
        pos.current = envolver(pos.current + VELOCIDAD * dt);
        el.scrollLeft = pos.current;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Si el scroll lo movió la persona (rueda, dedo, flechas), tomamos esa posición.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - pos.current) > 2) {
        pos.current = envolver(el.scrollLeft);
        if (pos.current !== el.scrollLeft) el.scrollLeft = pos.current;
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, [envolver]);

  const pausarUnRato = (ms: number) => {
    pausas.current.hasta = performance.now() + ms;
  };

  const mover = (dir: 1 | -1) => {
    pista.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
    pausarUnRato(1200);
  };

  // Arrastre con el mouse (el dedo ya desliza de forma nativa).
  const onMouseDown = (e: React.MouseEvent) => {
    const el = pista.current;
    if (!el || e.button !== 0) return;
    pausas.current.arrastre = true;
    arrastre.current = { x: e.clientX, inicio: el.scrollLeft, movido: 0 };
    el.style.cursor = "grabbing";
  };
  const onMouseMove = (e: React.MouseEvent) => {
    const el = pista.current;
    if (!el || !pausas.current.arrastre) return;
    const d = e.clientX - arrastre.current.x;
    arrastre.current.movido = Math.max(arrastre.current.movido, Math.abs(d));
    el.scrollLeft = arrastre.current.inicio - d;
  };
  const soltar = () => {
    if (!pausas.current.arrastre) return;
    pausas.current.arrastre = false;
    if (pista.current) pista.current.style.cursor = "";
  };
  // Si hubo arrastre, no abrir el link al soltar.
  const onClickCapture = (e: React.MouseEvent) => {
    if (arrastre.current.movido > 6) {
      e.preventDefault();
      e.stopPropagation();
      arrastre.current.movido = 0;
    }
  };

  return (
    <section aria-label="Empresas de Grupo Pueble" className="relative border-y border-white/[0.08] bg-[#0b0d11] py-10">
      <div
        ref={pista}
        onMouseEnter={() => (pausas.current.hover = true)}
        onMouseLeave={() => {
          pausas.current.hover = false;
          soltar();
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={soltar}
        onTouchStart={() => (pausas.current.toque = true)}
        onTouchEnd={() => {
          pausas.current.toque = false;
          pausarUnRato(1500);
        }}
        onFocus={() => (pausas.current.hover = true)}
        onBlur={() => (pausas.current.hover = false)}
        onClickCapture={onClickCapture}
        className="flex cursor-grab select-none gap-14 overflow-x-auto px-8 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {COPIAS.map((copia) =>
          EMPRESAS.map((e) => (
            <a
              key={`${copia}-${e.id}`}
              href={e.link}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              tabIndex={copia === 1 ? undefined : -1}
              aria-hidden={copia === 1 ? undefined : true}
              aria-label={`${e.nombre} (se abre en una pestaña nueva)`}
              title={e.nombre}
              className="flex h-16 w-40 shrink-0 items-center justify-center opacity-60 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src={e.logo}
                alt=""
                width={160}
                height={64}
                draggable={false}
                className="h-full w-full object-contain brightness-0 invert"
              />
            </a>
          )),
        )}
      </div>

      <button
        onClick={() => mover(-1)}
        aria-label="Logos anteriores"
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-[#101319]/80 p-2 text-white transition-colors hover:border-white/40 md:block"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => mover(1)}
        aria-label="Más logos"
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-[#101319]/80 p-2 text-white transition-colors hover:border-white/40 md:block"
      >
        <ChevronRight size={18} />
      </button>
    </section>
  );
}
