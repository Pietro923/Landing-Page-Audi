'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CARROCERIAS,
  MODELOS,
  MOTORES,
  type Carroceria,
  type Motor,
} from '@/data/modelos';
import ModelImage from './ModelImage';

type Filtro = Motor | Carroceria;

// Selector de modelos al estilo audi.com.ar: filtros por motorización y
// carrocería, y tarjetas en carrusel (home) o en grilla (/modelos).
export default function ModelExplorer({ layout }: { layout: 'carousel' | 'grid' }) {
  const [activos, setActivos] = useState<Filtro[]>([]);
  const track = useRef<HTMLDivElement>(null);

  const toggle = (f: Filtro) =>
    setActivos((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  // Dentro de cada grupo los filtros suman (OR); entre grupos se combinan (AND).
  const resultados = useMemo(() => {
    const motores = activos.filter((f): f is Motor => (MOTORES as Filtro[]).includes(f));
    const carrocerias = activos.filter((f): f is Carroceria => (CARROCERIAS as Filtro[]).includes(f));
    return MODELOS.map((m) => ({
      modelo: m,
      versiones: m.versiones.filter(
        (v) =>
          (motores.length === 0 || motores.includes(v.motor)) &&
          (carrocerias.length === 0 || carrocerias.includes(v.carroceria)),
      ),
    })).filter((r) => r.versiones.length > 0);
  }, [activos]);

  const total = resultados.reduce((n, r) => n + r.versiones.length, 0);

  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' });

  const chip = (f: Filtro) => (
    <button
      key={f}
      type="button"
      onClick={() => toggle(f)}
      aria-pressed={activos.includes(f)}
      className={`rounded-full px-5 py-2.5 text-sm transition-colors ${
        activos.includes(f)
          ? 'bg-white text-[#101319]'
          : 'border border-white/20 text-white hover:border-white/50'
      }`}
    >
      {f}
    </button>
  );

  return (
    <div>
      {/* Filtros */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActivos([])}
          aria-pressed={activos.length === 0}
          className={`rounded-full px-5 py-2.5 text-sm transition-colors ${
            activos.length === 0
              ? 'bg-white text-[#101319]'
              : 'border border-white/20 text-white hover:border-white/50'
          }`}
        >
          Todos
        </button>
        {MOTORES.map(chip)}
        <span className="mx-1 hidden h-6 w-px bg-white/15 sm:block" aria-hidden />
        {CARROCERIAS.map(chip)}
      </div>

      <div className="mb-8 flex items-end justify-between gap-4">
        <p className="text-3xl font-normal text-white md:text-4xl">
          {total} <span className="text-gray-400">{total === 1 ? 'versión' : 'versiones'}</span>
        </p>
        {layout === 'carousel' && resultados.length > 0 && (
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="rounded-full border border-white/20 p-3 text-white hover:border-white/50"
              aria-label="Modelos anteriores"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="rounded-full border border-white/20 p-3 text-white hover:border-white/50"
              aria-label="Más modelos"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      {resultados.length === 0 ? (
        <div className="card p-10 text-center text-gray-400">
          No hay modelos con esa combinación.{' '}
          <button type="button" onClick={() => setActivos([])} className="text-white underline">
            Ver todos
          </button>
        </div>
      ) : (
        <div
          ref={track}
          className={
            layout === 'carousel'
              ? '-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-4 [scrollbar-width:none]'
              : 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'
          }
        >
          {resultados.map(({ modelo, versiones }) => (
            <Link
              key={modelo.slug}
              href={`/modelos/${modelo.slug}`}
              className={`card group flex flex-col p-6 ${
                layout === 'carousel' ? 'w-[260px] shrink-0 snap-start md:w-[300px]' : ''
              }`}
            >
              <h3 className="text-2xl font-normal text-white">{modelo.nombre}</h3>
              <div className="relative my-4 h-36">
                <ModelImage
                  modelo={modelo}
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-auto flex items-center justify-between text-sm text-gray-400">
                <span>
                  {versiones.length} {versiones.length === 1 ? 'versión' : 'versiones'}
                </span>
                <ChevronRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
