// Empresas de Grupo Pueble: única fuente para la galería y el carrusel de logos.
import { MOSTRAR_DUCATI } from "@/data/sucursales";

export interface Empresa {
  id: string;
  nombre: string;
  descripcion: string;
  logo: string;
  imagen: string;
  link: string;
  actual?: boolean;
  /** El logo es claro y necesita fondo oscuro en las tarjetas blancas. */
  logoClaro?: boolean;
  /** No se muestra en el sitio (p. ej. marca sin autorización de publicación). */
  oculta?: boolean;
}

// Nombre = razón social - marca.
const TODAS: Empresa[] = [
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
    logoClaro: true,
    nombre: "Semage S.A. - Sitrak",
    descripcion: "Concesionario oficial Sitrak en Tucumán, camiones pesados con repuestos y postventa.",
    logo: "/GrupoPueble/logo/sitrak.png",
    imagen: "/GrupoPueble/vehiculo/sitrak_vehiculo.webp",
    link: "https://www.sitraktucuman.com",
  },
  {
    id: "masi-sa",
    oculta: !MOSTRAR_DUCATI,
    nombre: "Masi S.A. - Ducati",
    descripcion: "Concesionario oficial Ducati, ofreciendo motocicletas de alto rendimiento y estilo inigualable.",
    logo: "/GrupoPueble/logo/ducati_logo2.webp",
    imagen: "/GrupoPueble/vehiculo/ducati_vehiculo.webp",
    link: "https://www.ducatitucuman.com/",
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

export const EMPRESAS: Empresa[] = TODAS.filter((e) => !e.oculta);
