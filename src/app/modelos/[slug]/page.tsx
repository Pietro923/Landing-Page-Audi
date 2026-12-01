import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import ModelImage from '@/components/Modelos/ModelImage';
import { MODELOS, formatUSD, getModelo } from '@/data/modelos';

export function generateStaticParams() {
  return MODELOS.map((m) => ({ slug: m.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const modelo = getModelo((await params).slug);
  if (!modelo) return {};
  return {
    title: `${modelo.titulo} | UB Motors`,
    description: `${modelo.bajada} Consultalo en UB Motors, concesionario oficial Audi en Tucumán y Salta.`,
  };
}

export default async function ModeloPage({ params }: { params: Promise<{ slug: string }> }) {
  const modelo = getModelo((await params).slug);
  if (!modelo) notFound();

  const otros = MODELOS.filter((m) => m.slug !== modelo.slug).slice(0, 4);

  return (
    <div className="bg-[#101319] text-white">
      {/* Encabezado */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        {modelo.hero ? (
          <>
            <Image src={modelo.hero} alt={modelo.titulo} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#101319] via-black/40 to-black/20" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#2a303a_0%,#101319_70%)]">
            <div className="absolute inset-x-6 bottom-40 top-28 md:inset-x-[15%]">
              <ModelImage modelo={modelo} sizes="(max-width: 768px) 100vw, 70vw" priority />
            </div>
          </div>
        )}

        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-6 pb-16">
          <Link href="/modelos" className="mb-6 inline-flex items-center gap-1 text-sm text-gray-300 hover:text-white">
            <ChevronLeft size={16} />
            Todos los modelos
          </Link>
          <h1 className="mb-3 text-5xl font-light tracking-tight md:text-7xl">{modelo.titulo}</h1>
          {modelo.precioDesde && (
            <p className="mb-2 text-xl md:text-2xl">Desde {formatUSD(modelo.precioDesde)}</p>
          )}
          <p className="mb-8 max-w-2xl text-lg text-gray-300">{modelo.bajada}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#versiones" className="btn btn-primary">
              Ver versiones
            </a>
            <Link href="/contacto" className="btn btn-secondary">
              Consultar
            </Link>
          </div>
        </div>
      </section>

      {/* Versiones */}
      <section id="versiones" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-screen-2xl">
          <h2 className="mb-10 text-3xl font-light md:text-4xl">
            {modelo.versiones.length} {modelo.versiones.length === 1 ? 'versión' : 'versiones'}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modelo.versiones.map((v) => (
              <article key={v.nombre} className="card flex flex-col p-6">
                <span className="mb-4 w-fit rounded-full border border-white/15 px-3 py-1 text-xs text-gray-300">
                  {v.motor}
                </span>
                <div className="relative mb-4 h-40">
                  <ModelImage modelo={modelo} />
                </div>
                <h3 className="text-2xl font-light">{v.nombre}</h3>
                <p className="mb-6 text-sm text-gray-400">{v.carroceria}</p>
                <Link href="/contacto" className="btn btn-secondary mt-auto w-full">
                  Consultar por {v.nombre}
                </Link>
              </article>
            ))}
          </div>
          {modelo.precioSinImpuestos && (
            <p className="mt-6 text-sm text-gray-500">
              Precio sin impuestos nacionales: {formatUSD(modelo.precioSinImpuestos)}.
            </p>
          )}
        </div>
      </section>

      {/* Galería */}
      {modelo.galeria && (
        <section className="px-6 pb-20">
          <div className="mx-auto grid max-w-screen-2xl gap-4 md:grid-cols-2">
            {modelo.galeria.map((g) => (
              <div key={g.src} className="relative aspect-video overflow-hidden rounded-2xl">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Otros modelos */}
      <section className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-screen-2xl">
          <h2 className="mb-10 text-3xl font-light md:text-4xl">Otros modelos</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {otros.map((m) => (
              <Link key={m.slug} href={`/modelos/${m.slug}`} className="card group p-5">
                <h3 className="text-xl font-light">{m.nombre}</h3>
                <div className="relative mt-3 h-24">
                  <ModelImage modelo={m} className="object-contain transition-transform duration-500 group-hover:scale-105" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
