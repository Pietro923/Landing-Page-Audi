import Hero from '@/components/Home/Hero';
import ModelExplorer from '@/components/Modelos/ModelExplorer';
import ModelImage from '@/components/Modelos/ModelImage';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, MapPin } from 'lucide-react';
import { formatUSD, getModelo, type Modelo } from '@/data/modelos';

const tiles = [
  { title: 'Todos los modelos', href: '/modelos', image: '/Home/Q8-home.avif' },
  { title: 'Postventa', href: '/post-venta', image: '/Home/PostVenta-home.avif' },
  { title: 'Concesionarios', href: '/concesionarios', image: '/Home/entrega-llave-Home.avif' },
];

const destacados = [
  { slug: 'a6', titulo: 'Nuevo Audi A6', texto: 'El sedán ejecutivo de Audi, renovado por completo. Más eficiente, más silencioso y con un interior totalmente digital.' },
  { slug: 'q3', titulo: 'Audi Q3 | Diseñado para la vida', texto: 'El SUV compacto de Audi, en versión SUV y Sportback. Tecnología, confort y la calidad de siempre para el día a día.' },
];

function Destacado({ modelo, titulo, texto, invertido }: { modelo: Modelo; titulo: string; texto: string; invertido: boolean }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_center,#2f3641_0%,#171b22_75%)] ${invertido ? 'md:order-2' : ''}`}>
        <div className="absolute inset-8">
          <ModelImage modelo={modelo} sizes="(max-width: 768px) 90vw, 45vw" />
        </div>
      </div>
      <div>
        <h2 className="mb-3 text-4xl font-light tracking-tight md:text-5xl">{titulo}</h2>
        {modelo.precioDesde && <p className="mb-4 text-2xl">Desde {formatUSD(modelo.precioDesde)}</p>}
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-gray-300">{texto}</p>
        <Link href={`/modelos/${modelo.slug}`} className="btn btn-primary">
          Ver modelo
        </Link>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[#101319] text-white">
      <Hero />

      {/* Selector de modelos */}
      <section className="mx-auto max-w-screen-2xl overflow-hidden px-6 py-20">
        <h2 className="mb-8 text-4xl font-light tracking-tight md:text-5xl">Descubrí tu Audi</h2>
        <ModelExplorer layout="carousel" />
        <div className="mt-8">
          <Link href="/modelos" className="btn btn-secondary">
            Explorar modelos
          </Link>
        </div>
      </section>

      {/* Modelos destacados */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-screen-2xl space-y-24">
          {destacados.map((d, i) => {
            const modelo = getModelo(d.slug);
            return modelo ? <Destacado key={d.slug} modelo={modelo} titulo={d.titulo} texto={d.texto} invertido={i % 2 === 1} /> : null;
          })}
        </div>
      </section>

      {/* Accesos */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-4 md:grid-cols-3">
          {tiles.map((tile) => (
            <Link key={tile.title} href={tile.href} className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-900 md:aspect-square">
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-center">
                <h3 className="mb-3 text-3xl font-light">{tile.title}</h3>
                <span className="inline-flex items-center gap-1 border-b border-white/60 pb-0.5 text-sm">
                  Ver más <ChevronRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* UB Motors */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-screen-2xl items-center gap-16 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">UB Motors</p>
            <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl">
              Concesionario oficial Audi en el Norte Argentino
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-gray-300">
              Con más de 15 años de experiencia, UB Motors es tu concesionario oficial Audi en Tucumán y Salta, con
              la gama completa de modelos y el servicio que nos caracteriza.
            </p>
            <div className="mb-10 space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-gray-400" size={20} />
                <div>
                  <p className="mb-1 font-medium">Tucumán</p>
                  <p className="text-sm text-gray-400">Santiago del Estero 902</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-gray-400" size={20} />
                <div>
                  <p className="mb-1 font-medium">Salta · también Ducati</p>
                  <p className="text-sm text-gray-400">Av. Belgrano 1050</p>
                </div>
              </div>
            </div>
            <Link href="/nosotros" className="btn btn-primary">
              Conocé más sobre nosotros
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { src: '/Concesionarios/centro/salon.JPG', alt: 'Salón de UB Motors en Tucumán' },
              { src: '/Concesionarios/salta/exterior.jpg', alt: 'Frente de UB Motors Salta' },
              { src: '/Concesionarios/salta/sala.jpg', alt: 'Sala de exposición de UB Motors Salta' },
              { src: '/Concesionarios/centro/salon2.JPG', alt: 'Showroom de UB Motors en Tucumán' },
            ].map((img, i) => (
              <div key={img.src} className={`relative h-64 overflow-hidden rounded-2xl ${i % 2 === 1 ? 'mt-8' : ''}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Audi A3 */}
      <section className="relative h-[100svh] w-full bg-black">
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover">
          <source src="/Videos/A3.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-screen-2xl flex-col justify-end px-6 pb-24 text-white">
          <h2 className="mb-3 text-5xl font-light tracking-tight md:text-7xl">Audi A3</h2>
          <p className="mb-8 text-lg text-gray-200 md:text-xl">Sportback y Sedán, también en versiones S3 y RS 3</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/modelos/a3" className="btn btn-primary">
              Ver modelo
            </Link>
            <Link href="/contacto" className="btn btn-secondary">
              Consultar
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
