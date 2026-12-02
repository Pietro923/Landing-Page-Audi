// Detalle de cada versión (página /modelos/<modelo>/<version>).
// Cada bloque es opcional: la página solo muestra lo que esté cargado, así que nunca
// aparecen datos inventados ni imágenes rotas. Cargar únicamente datos verificados
// en la ficha oficial.

import media from './versiones-media.json';

export interface Foto {
  src: string;
  alt?: string;
}

export interface Color {
  nombre: string;
  /** Color aproximado para la muestra. */
  hex: string;
  /** Foto del auto en ese color. */
  foto?: string;
}

export interface DetalleVersion {
  bajada?: string;
  /** Foto ambientada del encabezado. */
  hero?: string;
  /** Recorte vertical del encabezado para celulares. */
  heroMovil?: string;
  galeria?: Foto[];
  colores?: Color[];
  destacados?: { titulo: string; texto: string; foto?: string }[];
  ficha?: { grupo: string; datos: [string, string][] }[];
  /** PDF con la ficha o las dimensiones (ruta dentro de public/). */
  fichaPdf?: string;
}

// Textos y datos cargados a mano. Clave: "<slug del modelo>/<slug de la versión>".
const MANUAL: Record<string, DetalleVersion> = {
  'a3/a3-sportback': {
    hero: '/img/modelos/a3-sportback/hero.webp',
    heroMovil: '/img/modelos/a3-sportback/movil.webp',
    galeria: [
      { src: '/img/modelos/a3-sportback/det1.webp', alt: 'Audi A3 Sportback: vista lateral' },
      { src: '/img/modelos/a3-sportback/det2.webp', alt: 'Audi A3 Sportback: vista trasera' },
      { src: '/img/modelos/a3-sportback/ext4.webp', alt: 'Audi A3 Sportback: vista delantera en movimiento' },
      { src: '/img/modelos/a3-sportback/det3.webp', alt: 'Audi A3 Sportback: llanta y detalle trasero' },
      { src: '/img/modelos/a3-sportback/luces.webp', alt: 'Audi A3 Sportback: firma lumínica delantera' },
      { src: '/img/modelos/a3-sportback/int4.webp', alt: 'Audi A3 Sportback: vista trasera en movimiento' },
      { src: '/img/modelos/a3-sportback/ext2.webp', alt: 'Audi A3 Sportback: interior y tablero' },
      { src: '/img/modelos/a3-sportback/ext3.webp', alt: 'Audi A3 Sportback: puesto de conducción' },
      { src: '/img/modelos/a3-sportback/int3.webp', alt: 'Audi A3 Sportback: butacas delanteras' },
    ],
    colores: [
      { nombre: 'Gris Flecha Efecto Perla', hex: '#a5b2b9', foto: '/img/modelos/a3-sportback/colores/gris-flecha-efecto-perla.webp' },
      { nombre: 'Negro Brillante', hex: '#050505', foto: '/img/modelos/a3-sportback/colores/negro-brillante.webp' },
      { nombre: 'Blanco Arkona', hex: '#f6f6f6', foto: '/img/modelos/a3-sportback/colores/blanco-arkona.webp' },
      { nombre: 'Negro Mito Metalizado', hex: '#101010', foto: '/img/modelos/a3-sportback/colores/negro-mito-metalizado.webp' },
      { nombre: 'Azul Navarra Metalizado', hex: '#0a275a', foto: '/img/modelos/a3-sportback/colores/azul-navarra-metalizado.webp' },
      { nombre: 'Blanco Glaciar Metalizado', hex: '#e5e8eb', foto: '/img/modelos/a3-sportback/colores/blanco-glaciar-metalizado.webp' },
      { nombre: 'Rojo Progresivo Metalizado', hex: '#e41523', foto: '/img/modelos/a3-sportback/colores/rojo-progresivo-metalizado.webp' },
      { nombre: 'Gris Manhattan Metalizado', hex: '#2b3338', foto: '/img/modelos/a3-sportback/colores/gris-manhattan-metalizado.webp' },
      { nombre: 'Verde Distrito Metalizado', hex: '#4d5941', foto: '/img/modelos/a3-sportback/colores/verde-distrito-metalizado.webp' },
    ],
    bajada: 'El compacto de cinco puertas de Audi: diseño deportivo, interior digital y espacio para todos los días.',
    destacados: [
      {
        titulo: 'Diseño exterior',
        foto: '/img/modelos/a3-sportback/ext1.webp',
        texto: 'Frente renovado con la parrilla Singleframe sin marco, tomas de aire amplias y los aros Audi en 2D. Los faros Matrix LED son opcionales.',
      },
      {
        titulo: 'Espacio y versatilidad',
        foto: '/img/modelos/a3-sportback/int1.webp',
        texto: 'Baúl de 380 litros, ampliable a 1.200 litros. El respaldo trasero se abate en proporción 40:20:40.',
      },
      {
        titulo: 'Conducción',
        foto: '/img/modelos/a3-sportback/int2.webp',
        texto: 'Caja S tronic de doble embrague y Audi drive select para elegir el modo de manejo.',
      },
    ],
    ficha: [
      {
        grupo: 'Capacidades',
        datos: [
          ['Baúl', '380 l'],
          ['Baúl con asientos abatidos', '1.200 l'],
        ],
      },
      {
        grupo: 'Transmisión',
        datos: [['Caja', 'S tronic de doble embrague']],
      },
    ],
  },
};

// Fotos y colores (generados desde las páginas oficiales) viven en versiones-media.json.
// Lo cargado a mano en MANUAL tiene prioridad. Falta S3 Sedán: la página de Audi
// mostraba fotos del RS 3.
const MEDIA = media as Record<string, DetalleVersion>;
export const DETALLES: Record<string, DetalleVersion> = Object.fromEntries(
  [...new Set([...Object.keys(MEDIA), ...Object.keys(MANUAL)])].map((k) => [k, { ...MEDIA[k], ...MANUAL[k] }]),
);
