import Image from "next/image";
import GrupoPueble from "@/components/GrupoPueble/GrupoPueble";
import LogoMarquee from "@/components/GrupoPueble/LogoMarquee";

export default function GrupoPueblePage() {
  return (
    <div className="min-h-screen bg-[#0a0d11] text-white">
      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        {/* Background */}
        <Image
            src="/Concesionarios/salta/exterior.jpg"
            sizes="100vw"
            alt="Grupo Pueble - Empresas del Norte Argentino"
            fill
            priority
            className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/70 to-black/50" />
        <div className="relative z-10 max-w-screen-2xl mx-auto text-center text-white px-6 flex flex-col justify-center h-full">
          <div className="inline-block mb-6">
            <span className="eyebrow">
              Grupo Empresarial
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-6xl font-light mb-6 tracking-tight">
            Grupo Pueble
          </h1>
          <div className="flex justify-center mb-8">
            <Image
              src="/GrupoPueble/LogoPueble.webp"
              alt="Logo Grupo Pueble"
              width={800}
              height={200}
              className="h-44 w-auto"
            />
          </div>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Un grupo empresarial con más de 20 años de trayectoria, en maquinaria agrícola, autos, camiones y motos
          </p>
        </div>
      </section>

      <LogoMarquee />

      <GrupoPueble />

      {/* Historia */}
      <section className="bg-[#0a0d11] py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="eyebrow">
              Historia
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
            Más de 20 Años de Trayectoria
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light">
            Grupo Pueble es un grupo empresarial argentino con una sólida trayectoria en la comercialización 
            de maquinaria agrícola, autos, camiones y motos. Con presencia en Tucumán y Salta, nos destacamos 
            por nuestro compromiso con la excelencia y la satisfacción de nuestros clientes.
          </p>
        </div>
      </section>
    </div>
  );
}