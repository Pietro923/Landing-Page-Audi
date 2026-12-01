import type { Metadata } from 'next';
import SucursalPage from '@/components/Concesionarios/SucursalPage';
import { SUCURSALES } from '@/data/sucursales';

const sucursal = SUCURSALES.find((s) => s.slug === 'tucuman')!;

export const metadata: Metadata = {
  title: 'UB Motors Tucumán | Concesionario oficial Audi',
  description: `Concesionario oficial Audi en ${sucursal.direccion}, San Miguel de Tucumán. Venta de 0 km, service oficial y repuestos.`,
};

export default function TucumanCentro() {
  return <SucursalPage sucursal={sucursal} />;
}
