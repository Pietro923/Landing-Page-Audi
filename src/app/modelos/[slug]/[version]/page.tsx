import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, Download } from 'lucide-react';
import ModelImage from '@/components/Modelos/ModelImage';
import ColorPicker from '@/components/Modelos/ColorPicker';
import { MODELOS, getModelo, slugVersion } from '@/data/modelos';
import { DETALLES } from '@/data/versiones';
import { SUCURSALES, whatsappLink } from '@/data/sucursales';

type Params = Promise<{ slug: string; version: string }>;

export function generateStaticParams() {
  return MODELOS.flatMap((m) => m.versiones.map((v) => ({ slug: m.slug, version: slugVersion(v.nombre) })));
}

export const dynamicParams = false;

async function buscar(params: Params) {
  const { slug, version } = await params;
  const modelo = getModelo(slug);
  const v = modelo?.versiones.find((x) => slugVersion(x.nombre) === version.toLowerCase());
  if (!modelo || !v) return null;
  return { modelo, v, detalle: DETALLES[`${modelo.slug}/${slugVersion(v.nombre)}`] ?? {} };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const r = await buscar(params);
  if (!r) return {};
  return {
    title: `Audi ${r.v.nombre} | UB Motors`,
    description: r.detalle.bajada ?? `Audi ${r.v.nombre} en UB Motors, concesionario oficial en Tucumán y Salta.`,
  };
}

export default async function VersionPage({ params }: { params: Params }) {
  const r = await buscar(params);
  if (!r) notFound();
  const { modelo, v, detalle } = r;
  const hermanas = modelo.versiones.filter((x) => x.nombre !== v.nombre);
  const comercial = SUCURSALES[0].comerciales[0];
  const consulta = whatsappLink(comercial.whatsapp, `Hola ${comercial.nombre.split(' ')[0]}, quiero consultar por el Audi ${v.nombre}.`);
  // Solo fotos de esta versión: la del modelo puede mostrar otra carrocería.
  const hero = detalle.hero;

  const secciones = [
    detalle.destacados && { id: 'destacados', label: 'Destacados' },
    detalle.galeria && { id: 'galeria', label: 'Galería' },
    detalle.colores && { id: 'colores', label: 'Colores' },
    (detalle.ficha || detalle.fichaPdf) && { id: 'ficha', label: 'Ficha técnica' },
  ].filter((x): x is { id: string; label: string } => Boolean(x));

  return (
    <div className="bg-[#101319] text-white">
      {/* Encabezado */}
      <section className="relative flex min-h-[85svh] items-end overflow-hidden">
        {hero ? (
          <>
            <Image src={hero} alt={`Audi ${v.nombre}`} fill priority sizes="100vw" className={`object-cover ${detalle.heroMovil ? 'hidden md:block' : ''}`} />
            {detalle.heroMovil && (
              <Image src={detalle.heroMovil} alt={`Audi ${v.nombre}`} fill priority sizes="100vw" className="object-cover md:hidden" />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-[#101319] via-black/30 to-black/30" />
          </>
        ) : (
          <div className="absolute inset-x-6 bottom-52 top-28 md:inset-x-[18%]">
            <ModelImage modelo={modelo} sizes="(max-width: 768px) 100vw, 64vw" priority />
          </div>
        )}
        <div className="relative z-10 mx-auto flex w-full max-w-screen-xl flex-col items-center px-6 pb-12 text-center">
          <Link href={`/modelos/${modelo.slug}`} className="mb-4 inline-flex items-center gap-1 text-sm text-gray-300 hover:text-white">
            <ChevronLeft size={16} />
            {modelo.titulo}
          </Link>
          <h1 className="mb-3 text-5xl font-light tracking-tight md:text-6xl">{v.nombre}</h1>
          <p className="mb-2 text-sm text-gray-400">
            {v.carroceria} · {v.motor}
          </p>
          {detalle.bajada && <p className="mb-6 max-w-2xl text-lg text-gray-300">{detalle.bajada}</p>}
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href={consulta} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Solicitar asesoramiento
            </a>
            <Link href="/contacto" className="btn btn-secondary">
              Contacto
            </Link>
          </div>
        </div>
      </section>

      {/* Navegación interna */}
      {secciones.length > 0 && (
        <nav aria-label="Secciones" className="sticky top-16 z-30 border-y border-white/[0.08] bg-[#0b0d11]">
          <ul className="mx-auto flex max-w-screen-xl justify-center gap-6 overflow-x-auto px-6 text-sm">
            {secciones.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block whitespace-nowrap py-3 text-gray-300 hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {detalle.destacados && (
        <section id="destacados" className="scroll-mt-32 px-6 py-20">
          <div className="mx-auto grid max-w-screen-xl gap-4 md:grid-cols-3">
            {detalle.destacados.map((d) => (
              <article key={d.titulo} className="card overflow-hidden text-center">
                {d.foto && (
                  <div className="relative aspect-[4/3]">
                    <Image src={d.foto} alt={d.titulo} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="mb-2 text-xl font-light">{d.titulo}</h2>
                  <p className="text-[15px] leading-relaxed text-gray-400">{d.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {detalle.galeria && (
        <section id="galeria" className="scroll-mt-32 px-6 pb-20">
          <h2 className="mb-8 text-center text-3xl font-light">Galería</h2>
          <div className="mx-auto grid max-w-screen-xl grid-cols-2 gap-4 md:grid-cols-3">
            {detalle.galeria.map((f) => (
              <div key={f.src} className="relative aspect-square overflow-hidden rounded-2xl">
                <Image src={f.src} alt={f.alt ?? `Audi ${v.nombre}`} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {detalle.colores && (
        <section id="colores" className="scroll-mt-32 px-6 pb-20">
          <h2 className="mb-8 text-center text-3xl font-light">Colores</h2>
          <ColorPicker key={v.nombre} colores={detalle.colores} modelo={v.nombre} />
        </section>
      )}

      {(detalle.ficha || detalle.fichaPdf) && (
        <section id="ficha" className="scroll-mt-32 px-6 pb-20">
          <h2 className="mb-8 text-center text-3xl font-light">Ficha técnica</h2>
          <div className="mx-auto max-w-3xl space-y-6">
            {detalle.ficha?.map((g) => (
              <div key={g.grupo} className="card p-6">
                <h3 className="mb-3 text-lg font-normal">{g.grupo}</h3>
                <dl className="divide-y divide-white/[0.08] text-[15px]">
                  {g.datos.map(([k, valor]) => (
                    <div key={k} className="flex justify-between gap-6 py-2.5">
                      <dt className="text-gray-400">{k}</dt>
                      <dd className="text-right tabular-nums">{valor}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {detalle.fichaPdf && (
              <div className="flex justify-center">
                <a href={detalle.fichaPdf} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <Download size={16} />
                  Descargar ficha (PDF)
                </a>
              </div>
            )}
            <p className="text-center text-xs text-gray-500">
              Datos de audi.com.ar para la motorización base. Pueden variar según versión y equipamiento; confirmalos con tu asesor.
            </p>
          </div>
        </section>
      )}

      {hermanas.length > 0 && (
        <section className="border-t border-white/[0.08] px-6 py-16">
          <h2 className="mb-8 text-center text-3xl font-light">Otras versiones del {modelo.nombre}</h2>
          <div className="mx-auto flex max-w-screen-xl flex-wrap justify-center gap-3">
            {hermanas.map((h) => (
              <Link key={h.nombre} href={`/modelos/${modelo.slug}/${slugVersion(h.nombre)}`} className="btn btn-secondary">
                {h.nombre}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
