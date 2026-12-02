// Detalle de cada versión (página /modelos/<modelo>/<version>).
// Cada bloque es opcional: la página solo muestra lo que esté cargado, así que nunca
// aparecen datos inventados ni imágenes rotas. Cargar únicamente datos verificados
// en la ficha oficial.

export interface Foto {
  src: string;
  alt: string;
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
  galeria?: Foto[];
  colores?: Color[];
  destacados?: { titulo: string; texto: string; foto?: string }[];
  ficha?: { grupo: string; datos: [string, string][] }[];
  /** PDF con la ficha o las dimensiones (ruta dentro de public/). */
  fichaPdf?: string;
}

/** Clave: "<slug del modelo>/<slug de la versión>". */
export const DETALLES: Record<string, DetalleVersion> = {
  'a3/a3-sedan': {
    hero: '/Modelos/A3/a3-Sedan.avif',
  },
  'a3/a3-sportback': {
    bajada: 'El compacto de cinco puertas de Audi: diseño deportivo, interior digital y espacio para todos los días.',
    destacados: [
      {
        titulo: 'Diseño exterior',
        texto: 'Frente renovado con la parrilla Singleframe sin marco, tomas de aire amplias y los aros Audi en 2D. Los faros Matrix LED son opcionales.',
      },
      {
        titulo: 'Espacio y versatilidad',
        texto: 'Baúl de 380 litros, ampliable a 1.200 litros. El respaldo trasero se abate en proporción 40:20:40.',
      },
      {
        titulo: 'Conducción',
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
