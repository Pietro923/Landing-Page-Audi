import type { Metadata } from 'next';
import Image from 'next/image';
import SucursalPage from '@/components/Concesionarios/SucursalPage';
import { DUCATI_URL, MOSTRAR_DUCATI, SUCURSALES } from '@/data/sucursales';

const sucursal = SUCURSALES.find((s) => s.slug === 'salta')!;

export const metadata: Metadata = {
  title: 'UB Motors Salta | Concesionario oficial Audi',
  description: `Concesionario oficial Audi en ${sucursal.direccion}, Salta. Venta de 0 km, service oficial y repuestos.`,
};

function Ducati() {
  return (
    <section className="px-6 pb-20">
      <div className="mx-auto grid max-w-screen-xl items-center overflow-hidden rounded-2xl border border-white/10 bg-[#191d24] md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px]">
          <Image
            src="/GrupoPueble/vehiculo/ducati_vehiculo.webp"
            alt="Moto Ducati"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="p-8 md:p-12">
          <p className="eyebrow mb-3">En la misma sucursal</p>
          <h2 className="mb-4 text-3xl font-light md:text-4xl">También Ducati</h2>
          <p className="mb-8 text-lg leading-relaxed text-gray-300">
            En UB Motors Salta también encontrás la gama completa de motos Ducati, con venta, service y repuestos
            oficiales.
          </p>
          <a href={DUCATI_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Ver motos Ducati
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Salta() {
  return <SucursalPage sucursal={sucursal} extra={MOSTRAR_DUCATI ? <Ducati /> : undefined} />;
}
