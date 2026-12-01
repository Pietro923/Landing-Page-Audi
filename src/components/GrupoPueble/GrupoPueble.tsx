"use client";

// Mismo componente que usa landing-page-sitrak (src/components/Home/GrupoPueble.tsx),
// adaptado a este sitio: textos en español sin next-intl, UB Motors como empresa
// actual y colores del tema oscuro de Audi.

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface Empresa {
  id: string;
  nombre: string;
  descripcion: string;
  logo: string;
  imagen: string;
  link: string;
  actual?: boolean;
}

// Nombre = razón social - marca.
const EMPRESAS: Empresa[] = [
  {
    id: "ub-motors",
    nombre: "UB Motors - Audi",
    descripcion: "Concesionario oficial Audi, brindando vehículos de lujo con tecnología avanzada y diseño sofisticado.",
    logo: "/GrupoPueble/logo/audi.png",
    imagen: "/GrupoPueble/vehiculo/A5.avif",
    link: "https://www.instagram.com/audiubmotors/",
    actual: true,
  },
  {
    id: "semage-sitrak",
    nombre: "Semage S.A. - Sitrak",
    descripcion: "Concesionario oficial Sitrak en Tucumán, camiones pesados con repuestos y postventa.",
    logo: "/GrupoPueble/logo/sitrak.png",
    imagen: "/GrupoPueble/vehiculo/sitrak_vehiculo.webp",
    link: "https://www.sitraktucuman.com",
  },
  {
    id: "masi-sa",
    nombre: "Masi S.A. - Ducati",
    descripcion: "Concesionario oficial Ducati, ofreciendo motocicletas de alto rendimiento y estilo inigualable.",
    logo: "/GrupoPueble/logo/ducati_logo2.webp",
    imagen: "/GrupoPueble/vehiculo/ducati_vehiculo.webp",
    link: "https://www.instagram.com/ducatitucuman/",
  },
  {
    id: "cp-motors-kia",
    nombre: "CP Motors - Kia",
    descripcion: "Desde vehículos familiares confiables hasta motocicletas legendarias americanas: CP Motors ofrece la innovación de Kia y el espíritu libre de Indian Motorcycle.",
    logo: "/GrupoPueble/logo/kia.png",
    imagen: "/GrupoPueble/vehiculo/kia_vehiculo.webp",
    link: "https://www.instagram.com/kia.tucuman/",
  },
  {
    id: "semage-baic",
    nombre: "Semage S.A. - BAIC",
    descripcion: "Concesionario oficial BAIC en Tucumán.",
    logo: "/GrupoPueble/logo/baic_logo.png",
    imagen: "/GrupoPueble/vehiculo/bj40.avif",
    link: "https://baictucuman.com.ar/grupo-pueble",
  },
  {
    id: "cp-motors-indian",
    nombre: "CP Motors - Indian Motorcycle",
    descripcion: "Motocicletas Indian en Tucumán, el espíritu libre americano.",
    logo: "/GrupoPueble/logo/Indian_Motorcycle_logo.svg.png",
    imagen: "/GrupoPueble/vehiculo/Indian.webp",
    link: "https://www.instagram.com/indian_motorcycle_tuc/",
  },
  {
    id: "pueble-sa-case",
    nombre: "Pueble S.A. - Case IH",
    descripcion: "Maquinaria agrícola y de construcción de primera línea y soluciones integrales para el sector agroindustrial.",
    logo: "/GrupoPueble/logo/case.webp",
    imagen: "/GrupoPueble/vehiculo/case_vehiculo.webp",
    link: "https://www.instagram.com/pueblesa/",
  },
  {
    id: "pueble-sa-jcb",
    nombre: "Pueble S.A. - JCB",
    descripcion: "Maquinaria de construcción de primera línea y soluciones integrales para el sector de la construcción.",
    logo: "/GrupoPueble/logo/jcb.webp",
    imagen: "/GrupoPueble/vehiculo/jcb-construccion.webp",
    link: "https://www.instagram.com/jcbpueblesa/",
  },
  {
    id: "semage-sa",
    nombre: "Semage S.A. - Acogra",
    descripcion: "Servicio de venta de repuestos de maquinarias agrícolas y viales Case IH y JCB.",
    logo: "/GrupoPueble/logo/Semage.PNG",
    imagen: "/GrupoPueble/vehiculo/semage_vehiculo.webp",
    link: "https://www.instagram.com/SemageGp/",
  },
];

// Hook viewport: null evita hydration mismatch
function useIsDesktop(): boolean | null {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const raf = requestAnimationFrame(() => setIsDesktop(mq.matches));
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", handler);
    };
  }, []);
  return isDesktop;
}

function EmpresaOverlay({ empresa }: { empresa: Empresa }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0 z-20 flex flex-col items-start justify-end p-6 md:p-8"
    >
      {empresa.actual && (
        <span className="mb-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#101319]">
          Estás acá
        </span>
      )}
      <Image
        src={empresa.logo}
        alt={`Logo ${empresa.nombre}`}
        width={120}
        height={48}
        className="mb-3 h-10 w-auto rounded-md bg-white/10 object-contain p-2 backdrop-blur-sm md:h-12"
      />
      <h3 className="mb-1 text-2xl font-light text-white md:mb-2 md:text-3xl">{empresa.nombre}</h3>
      <p className="mb-4 line-clamp-2 max-w-sm text-sm text-white/80 md:text-base">{empresa.descripcion}</p>
      <a
        href={empresa.link}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="btn btn-light px-5 py-2 text-sm md:text-sm"
      >
        Conocer más
        <ExternalLink size={14} aria-hidden />
      </a>
    </motion.div>
  );
}

interface GalleryProps {
  empresas: Empresa[];
  activeImage: number;
  setActiveImage: (i: number) => void;
}

function DesktopGallery({ empresas, activeImage, setActiveImage }: GalleryProps) {
  const reduce = useReducedMotion();
  return (
    <div className="flex h-[620px] w-full items-stretch gap-2">
      {empresas.map((empresa, index) => {
        const isActive = activeImage === index;
        return (
          <motion.div
            key={empresa.id}
            className="relative min-w-0 cursor-pointer"
            animate={{ flexGrow: isActive ? 5 : 1 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ flexShrink: 1, flexBasis: 0, transform: "translateZ(0)" }}
            onMouseEnter={() => setActiveImage(index)}
            onFocus={() => setActiveImage(index)}
            onClick={() => {
              if (isActive) window.open(empresa.link, "_blank", "noopener,noreferrer");
              else setActiveImage(index);
            }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <Image
                src={empresa.imagen}
                alt={empresa.nombre}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 700px"
                quality={75}
                priority={index === 0}
              />

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/40 to-transparent"
                  />
                )}
              </AnimatePresence>

              {!isActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2, delay: 0.15 }}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/65 transition-colors hover:bg-black/45"
                >
                  <span className="-rotate-90 select-none whitespace-nowrap text-xs font-medium text-white/70">
                    {empresa.nombre}
                  </span>
                </motion.div>
              )}
            </div>

            <AnimatePresence>{isActive && <EmpresaOverlay empresa={empresa} />}</AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

function MobileGallery({ empresas, activeImage, setActiveImage }: GalleryProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      {empresas.map((empresa, index) => {
        const isActive = activeImage === index;
        return (
          <motion.div
            key={empresa.id}
            layout
            className="relative w-full cursor-pointer"
            style={{ height: isActive ? 280 : 60, zIndex: isActive ? 30 : 1 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={() => {
              if (isActive) window.open(empresa.link, "_blank", "noopener,noreferrer");
              else setActiveImage(index);
            }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <Image
                src={empresa.imagen}
                alt={empresa.nombre}
                fill
                className="object-cover object-center"
                sizes="100vw"
                quality={75}
                priority={index === 0}
              />

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
                  />
                )}
              </AnimatePresence>

              {!isActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2, delay: 0.15 }}
                  className="absolute inset-0 z-10 flex items-center bg-black/70 px-5"
                >
                  <span className="select-none text-sm font-medium text-white/80">{empresa.nombre}</span>
                </motion.div>
              )}
            </div>

            <AnimatePresence>{isActive && <EmpresaOverlay empresa={empresa} />}</AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function GrupoPueble() {
  const [activeImage, setActiveImage] = useState(0);
  const isDesktop = useIsDesktop();
  const handleSetActive = useCallback((i: number) => setActiveImage(i), []);

  return (
    <section
      id="grupo"
      aria-labelledby="grupo-title"
      className="relative scroll-mt-20 overflow-hidden bg-[#101319] py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center lg:mb-12">
          <span className="eyebrow mb-4 block">Grupo empresarial</span>
          <h2 id="grupo-title" className="mb-6 text-3xl font-light tracking-tight sm:text-4xl md:text-6xl">
            Empresas del grupo
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400 lg:text-xl">
            Más de 20 años de trayectoria liderando el sector automotriz y agrícola en el norte argentino.
          </p>
        </div>

        {isDesktop === null ? (
          <div className="h-[756px] w-full rounded-2xl bg-white/5 md:h-[620px]" />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {isDesktop ? (
              <DesktopGallery empresas={EMPRESAS} activeImage={activeImage} setActiveImage={handleSetActive} />
            ) : (
              <MobileGallery empresas={EMPRESAS} activeImage={activeImage} setActiveImage={handleSetActive} />
            )}
          </motion.div>
        )}

        {isDesktop !== null && (
          <p className="mt-6 text-center text-sm text-gray-400">Hacé clic en cada empresa para conocer más detalles.</p>
        )}
      </div>
    </section>
  );
}
