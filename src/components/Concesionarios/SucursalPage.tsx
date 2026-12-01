import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { HORARIO, whatsappLink, type Sucursal } from '@/data/sucursales';

const servicios = [
  {
    titulo: 'Venta de 0 km',
    texto: 'Toda la gama Audi vigente, test drive y financiación. Tomamos tu usado como parte de pago.',
    href: '/modelos',
    accion: 'Ver modelos',
  },
  {
    titulo: 'Service oficial',
    texto: 'Mantenimiento con el plan de Audi, diagnóstico electrónico y técnicos capacitados por la marca.',
    href: '/post-venta',
    accion: 'Ir a postventa',
  },
  {
    titulo: 'Repuestos y accesorios',
    texto: 'Repuestos originales Audi y accesorios para tu modelo, con pedido a fábrica cuando no hay stock.',
    href: '/contacto',
    accion: 'Consultar',
  },
];

// Tarjeta de dato de contacto: ícono en caja fija de 40 px, contenido alineado
// arriba y toda la tarjeta clickeable cuando tiene destino.
function DatoCard({
  icon,
  titulo,
  href,
  externo,
  children,
}: {
  icon: ReactNode;
  titulo: string;
  href?: string;
  externo?: boolean;
  children: ReactNode;
}) {
  const contenido = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-gray-300 transition-colors group-hover:text-white">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="mb-2 text-lg font-normal text-white">{titulo}</h3>
        <div className="space-y-1 text-[15px] leading-relaxed text-gray-400">{children}</div>
      </div>
      {href && (
        <ArrowUpRight size={18} className="shrink-0 text-gray-500 transition-colors group-hover:text-white" aria-hidden />
      )}
    </>
  );
  const clase = 'card group flex items-start gap-4 p-6 text-left';
  if (!href) return <div className={clase}>{contenido}</div>;
  return (
    <a href={href} className={`${clase} hover:bg-[#1e232b]`} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {contenido}
    </a>
  );
}

export default function SucursalPage({ sucursal, extra }: { sucursal: Sucursal; extra?: ReactNode }) {
  const comercial = sucursal.comerciales[0];
  const mensaje = `Hola, quiero consultar por un Audi en ${sucursal.nombre}.`;

  return (
    <div className="bg-[#101319] text-white">
      {/* Encabezado */}
      <section className="relative flex min-h-[80svh] items-end">
        <Image src={sucursal.hero} alt={`Salón de ${sucursal.nombre}`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-[#101319] via-black/50 to-black/30" />
        <div className="relative mx-auto w-full max-w-screen-xl px-6 pb-16">
          <p className="eyebrow mb-3">Concesionario oficial Audi</p>
          <h1 className="mb-3 text-5xl font-light tracking-tight md:text-6xl">{sucursal.nombre}</h1>
          <p className="mb-8 text-lg text-gray-300">
            {sucursal.direccion}, {sucursal.ciudad}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink(comercial.whatsapp, mensaje)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Escribir por WhatsApp
            </a>
            <a href={sucursal.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Cómo llegar
            </a>
          </div>
        </div>
      </section>

      {/* Datos */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-screen-xl gap-4 md:grid-cols-3">
          <DatoCard icon={<MapPin size={18} />} titulo="Dirección" href={sucursal.mapsUrl} externo>
            <p>{sucursal.direccion}</p>
            <p>{sucursal.ciudad}</p>
          </DatoCard>
          <DatoCard
            icon={sucursal.telefono ? <Phone size={18} /> : <Mail size={18} />}
            titulo="Contacto"
            href={sucursal.telefono ? `tel:${sucursal.telefono.numero}` : `mailto:${sucursal.email}`}
          >
            {sucursal.telefono && <p>{sucursal.telefono.label}</p>}
            <p className="truncate">{sucursal.email}</p>
          </DatoCard>
          <DatoCard icon={<Clock size={18} />} titulo="Horario">
            <p>Lunes a viernes</p>
            <p>8 a 13 y 14 a 18 h</p>
          </DatoCard>
        </div>
      </section>

      {/* Asesores */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-screen-xl">
          <h2 className="mb-2 text-center text-3xl font-light">Hablá con un asesor</h2>
          <p className="mb-8 text-center text-gray-400">Te responden por WhatsApp en horario comercial.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {sucursal.comerciales.map((c) => (
              <a
                key={c.whatsapp}
                href={whatsappLink(c.whatsapp, `Hola ${c.nombre.split(' ')[0]}, quiero consultar por un Audi.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex w-full items-center justify-between gap-4 p-6 hover:bg-[#1e232b] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
              >
                <div>
                  <p className="text-lg text-white">{c.nombre}</p>
                  <p className="text-sm text-gray-400 tabular-nums">{c.telefono}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/10 px-3 py-1.5 text-sm text-[#5fdc8f] transition-colors group-hover:bg-[#25D366]/20">
                  <span className="size-1.5 rounded-full bg-[#25D366]" aria-hidden />
                  WhatsApp
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="border-t border-white/[0.08] px-6 py-20">
        <div className="mx-auto max-w-screen-xl">
          <h2 className="mb-8 text-3xl font-light">Qué podés hacer acá</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {servicios.map((s) => (
              <Link key={s.titulo} href={s.href} className="card group flex flex-col p-6 hover:bg-[#1e232b]">
                <h3 className="mb-2 text-xl font-normal">{s.titulo}</h3>
                <p className="mb-6 text-[15px] leading-relaxed text-gray-400">{s.texto}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm text-gray-300 group-hover:text-white">
                  {s.accion}
                  <ArrowUpRight size={16} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {extra}

      {/* Mapa */}
      <section className="px-6 pb-24 pt-4">
        <div className="mx-auto max-w-screen-xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="mb-2 text-3xl font-light">Cómo llegar</h2>
              <p className="text-gray-400">
                {sucursal.direccion}, {sucursal.ciudad} · {HORARIO}
              </p>
            </div>
            <a href={sucursal.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Abrir en Google Maps
            </a>
          </div>
          <div className="h-[420px] overflow-hidden rounded-2xl border border-white/10 md:h-[480px]">
            <iframe
              src={sucursal.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Ubicación de ${sucursal.nombre}`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
