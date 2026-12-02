'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronUp, Facebook, Instagram } from 'lucide-react';
import { PietroButton } from './p-popover';
import { MODELOS } from '@/data/modelos';
import { HORARIO, POSTVENTA, SUCURSALES, whatsappLink } from '@/data/sucursales';

const columnas = [
  {
    titulo: 'Modelos',
    links: [
      { label: 'Todos los modelos', href: '/modelos' },
      ...MODELOS.map((m) => ({ label: m.titulo.replace('Nuevo ', ''), href: `/modelos/${m.slug}` })),
    ],
  },
  {
    titulo: 'Servicios',
    links: [
      { label: 'Postventa', href: '/post-venta' },
      { label: 'Concesionarios', href: '/concesionarios' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },
  {
    titulo: 'UB Motors',
    links: [
      { label: 'Nosotros', href: '/nosotros' },
      { label: 'Grupo Pueble', href: '/Grupo-Pueble' },
      { label: 'Trabajá con nosotros', href: '/trabaja-con-nosotros' },
      { label: 'Denuncias', href: '/denuncias' },
    ],
  },
];

const redes = [
  { Icon: Facebook, href: 'https://www.facebook.com/ubmotorstucuman', label: 'Facebook' },
  { Icon: Instagram, href: 'https://www.instagram.com/audiubmotors/', label: 'Instagram' },
];

const correos = [
  { area: 'Ventas', email: 'rojas.gonzalo@ubmotors.com.ar' },
  { area: 'Postventa', email: 'celeste.lopez@ubmotors.com.ar' },
  { area: 'Repuestos', email: 'repuestos@ubmotors.com.ar' },
  { area: 'Turnos', email: 'contacto@ubmotors.com.ar' },
];

// El año se calcula en el navegador: la página se genera estática en el build,
// así que un new Date() en el servidor quedaría fijo en el año del deploy.
const sinSuscripcion = () => () => {};
function useAnioActual() {
  return useSyncExternalStore(
    sinSuscripcion,
    () => new Date().getFullYear(),
    () => null,
  );
}

export default function Footer() {
  const anio = useAnioActual();

  return (
    <footer className="border-t border-white/[0.08] bg-[#0b0d11] text-white">
      <div className="mx-auto max-w-screen-xl px-6 py-16">
        {/* Marca + sucursales */}
        <div className="grid gap-12 border-b border-white/[0.08] pb-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <Image src="/Logos/audi.svg" alt="Audi" width={80} height={28} className="h-8 w-20 object-cover brightness-0 invert" />
              <span className="h-5 w-px bg-white/30" aria-hidden />
              <span className="text-sm text-white/80">UB Motors</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              Concesionario oficial Audi en Tucumán y Salta. {HORARIO}.
            </p>
            <div className="mt-6 flex gap-2">
              {redes.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm text-gray-500">Sucursales</h3>
            {SUCURSALES.map((s) => (
              <div key={s.slug}>
                <Link href={s.href} className="mb-1.5 inline-block text-base hover:text-gray-300">
                  {s.nombre.replace('UB Motors ', '')}
                </Link>
                <ul className="space-y-1 text-sm text-gray-400">
                  <li>
                    <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {s.direccion}, {s.ciudad}
                    </a>
                  </li>
                  {s.telefono && (
                    <li>
                      <a href={`tel:${s.telefono.numero}`} className="tabular-nums hover:text-white">
                        {s.telefono.label}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-sm text-gray-500">Contacto rápido</h3>
            <div>
              <p className="mb-1.5 text-base">Comerciales</p>
              <ul className="space-y-1 text-sm text-gray-400">
                {SUCURSALES.flatMap((s) =>
                  s.comerciales.map((c) => (
                    <li key={c.whatsapp}>
                      <a
                        href={whatsappLink(c.whatsapp, `Hola ${c.nombre.split(' ')[0]}, quiero consultar por un Audi.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white"
                      >
                        {c.nombre} <span className="text-gray-500">· {s.nombre.replace('UB Motors ', '')}</span>
                        <span className="block tabular-nums text-gray-500">{c.telefono}</span>
                      </a>
                    </li>
                  )),
                )}
              </ul>
            </div>
            <div>
              <p className="mb-1.5 text-base">Postventa</p>
              <ul className="space-y-1 text-sm text-gray-400">
                {POSTVENTA.map((p) => (
                  <li key={p.whatsapp}>
                    <a
                      href={whatsappLink(p.whatsapp, `Hola ${p.nombre.split(' ')[0]}, quiero hacer una consulta de postventa.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      {p.nombre} <span className="text-gray-500">· {p.rol}</span>
                      <span className="block tabular-nums text-gray-500">{p.telefono}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Navegación + correos */}
        <div className="grid gap-10 border-b border-white/[0.08] py-12 sm:grid-cols-2 lg:grid-cols-4">
          {columnas.map((col) => (
            <nav key={col.titulo} aria-label={col.titulo}>
              <h3 className="mb-4 text-sm text-gray-500">{col.titulo}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-300 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h3 className="mb-4 text-sm text-gray-500">Correos</h3>
            <ul className="space-y-2.5">
              {correos.map((c) => (
                <li key={c.email} className="text-sm">
                  <span className="block text-gray-500">{c.area}</span>
                  <a href={`mailto:${c.email}`} className="break-all text-gray-300 hover:text-white">
                    {c.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pie */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm text-gray-500 md:flex-row">
          <p>
            © {anio ?? ''} UB Motors. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <PietroButton />
            <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-white">
              Volver arriba
              <ChevronUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
