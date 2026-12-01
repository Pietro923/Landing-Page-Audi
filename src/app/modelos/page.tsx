import type { Metadata } from 'next';
import Link from 'next/link';
import ModelExplorer from '@/components/Modelos/ModelExplorer';
import { MODELOS, TOTAL_VERSIONES } from '@/data/modelos';

export const metadata: Metadata = {
  title: 'Todos los modelos Audi | UB Motors',
  description: `Explorá la gama Audi vigente en Argentina: ${MODELOS.map((m) => m.nombre).join(', ')}. ${TOTAL_VERSIONES} versiones en UB Motors, Tucumán y Salta.`,
};

export default function ModelosPage() {
  return (
    <div className="min-h-screen bg-[#101319] text-white">
      <div className="mx-auto max-w-screen-2xl px-6 pb-24 pt-36">
        <header className="mb-12 max-w-3xl">
          <p className="eyebrow mb-4">Gama Audi</p>
          <h1 className="mb-4 text-5xl font-light tracking-tight md:text-6xl">Todos los modelos</h1>
          <p className="text-lg text-gray-300 md:text-xl">
            Filtrá por motorización o carrocería y elegí el Audi que va con vos.
          </p>
        </header>

        <ModelExplorer layout="grid" />

        <div className="mt-20 text-center">
          <p className="mb-6 text-gray-400">¿Necesitás ayuda para elegir?</p>
          <Link href="/contacto" className="btn btn-primary">
            Hablá con un asesor
          </Link>
        </div>
      </div>
    </div>
  );
}
