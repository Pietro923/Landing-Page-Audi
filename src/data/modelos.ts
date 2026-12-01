// Gama Audi vigente en Argentina (fuente: audi.com.ar/es/modelos, dic-2026).
// Es la única fuente de datos de modelos del sitio: home, /modelos,
// páginas de cada modelo, menú y footer leen de acá.

export type Motor = 'Nafta' | 'Híbrido enchufable' | 'Eléctrico';
export type Carroceria = 'Sportback' | 'Sedán' | 'Avant' | 'SUV';

export interface Version {
  nombre: string;
  motor: Motor;
  carroceria: Carroceria;
}

export interface Modelo {
  slug: string;
  nombre: string;
  titulo: string;
  bajada: string;
  /** Imagen recortada del auto (fondo transparente). */
  imagen?: string;
  /** Foto ambientada para el encabezado de la página del modelo. */
  hero?: string;
  galeria?: { src: string; alt: string }[];
  /** Precio "desde" en U$D, solo cuando está publicado por Audi Argentina. */
  precioDesde?: number;
  precioSinImpuestos?: number;
  versiones: Version[];
}

export const MODELOS: Modelo[] = [
  {
    slug: 'a3',
    nombre: 'A3',
    titulo: 'Audi A3',
    bajada: 'Compacto, deportivo y con la tecnología de un Audi grande. Disponible en Sportback y Sedán, y en sus versiones S y RS.',
    imagen: '/Vehiculos/A3.webp',
    hero: '/Modelos/A3/a3-Sedan.avif',
    versiones: [
      { nombre: 'A3 Sportback', motor: 'Nafta', carroceria: 'Sportback' },
      { nombre: 'A3 Sedán', motor: 'Nafta', carroceria: 'Sedán' },
      { nombre: 'S3 Sportback', motor: 'Nafta', carroceria: 'Sportback' },
      { nombre: 'S3 Sedán', motor: 'Nafta', carroceria: 'Sedán' },
      { nombre: 'RS 3 Sportback', motor: 'Nafta', carroceria: 'Sportback' },
      { nombre: 'RS 3 Sedán', motor: 'Nafta', carroceria: 'Sedán' },
    ],
  },
  {
    slug: 'a5',
    nombre: 'A5',
    titulo: 'Audi A5',
    bajada: 'La nueva generación del A5 suma la versión Avant y los RS 5 híbridos enchufables, el RS más potente de la gama.',
    imagen: '/Vehiculos/A5.webp',
    hero: '/Modelos/A5/A5-stock-new.avif',
    galeria: [
      { src: '/Modelos/A5/frente.jpg', alt: 'Audi A5 Sedán, vista 3/4 frontal' },
      { src: '/Modelos/A5/atras.jpg', alt: 'Audi A5 Sedán, vista 3/4 trasera' },
      { src: '/Modelos/A5/frentereal.jpg', alt: 'Audi A5 Sedán, vista frontal' },
      { src: '/Modelos/A5/costado.jpg', alt: 'Audi A5 Sedán, vista lateral' },
    ],
    versiones: [
      { nombre: 'A5 Sedán', motor: 'Nafta', carroceria: 'Sedán' },
      { nombre: 'S5 Avant', motor: 'Nafta', carroceria: 'Avant' },
      { nombre: 'RS 5 Sedán', motor: 'Híbrido enchufable', carroceria: 'Sedán' },
      { nombre: 'RS 5 Avant', motor: 'Híbrido enchufable', carroceria: 'Avant' },
    ],
  },
  {
    slug: 'a6',
    nombre: 'A6',
    titulo: 'Nuevo Audi A6',
    bajada: 'El sedán ejecutivo de Audi, renovado por completo: más eficiente, más silencioso y con un interior totalmente digital.',
    imagen: '/Vehiculos/A6.webp',
    precioDesde: 123100,
    precioSinImpuestos: 101376,
    versiones: [{ nombre: 'A6 Sedán', motor: 'Nafta', carroceria: 'Sedán' }],
  },
  {
    slug: 'q3',
    nombre: 'Q3',
    titulo: 'Audi Q3',
    bajada: 'El SUV compacto de Audi, en versión SUV y Sportback. Diseñado para el día a día, con la calidad de siempre.',
    imagen: '/Vehiculos/Q3.webp',
    precioDesde: 58900,
    versiones: [
      { nombre: 'Q3 SUV', motor: 'Nafta', carroceria: 'SUV' },
      { nombre: 'Q3 Sportback', motor: 'Nafta', carroceria: 'Sportback' },
    ],
  },
  {
    slug: 'q5',
    nombre: 'Q5',
    titulo: 'Nuevo Audi Q5',
    bajada: 'El SUV más elegido de Audi estrena generación. Disponible como SUV y Sportback, y en las deportivas SQ5.',
    imagen: '/Vehiculos/Q5.webp',
    hero: '/Hero/Q5-desktop.jpg',
    versiones: [
      { nombre: 'Q5 SUV', motor: 'Nafta', carroceria: 'SUV' },
      { nombre: 'Q5 Sportback', motor: 'Nafta', carroceria: 'Sportback' },
      { nombre: 'SQ5 SUV', motor: 'Nafta', carroceria: 'SUV' },
      { nombre: 'SQ5 Sportback', motor: 'Nafta', carroceria: 'Sportback' },
    ],
  },
  {
    slug: 'q6',
    nombre: 'Q6',
    titulo: 'Audi Q6 e-tron',
    bajada: 'El SUV 100% eléctrico de Audi, con plataforma PPE, carga rápida y autonomía para viajar sin pensar en el enchufe.',
    versiones: [{ nombre: 'Q6 e-tron', motor: 'Eléctrico', carroceria: 'SUV' }],
  },
  {
    slug: 'q7',
    nombre: 'Q7',
    titulo: 'Audi Q7',
    bajada: 'Espacio para siete, confort de primera clase y tracción quattro para ir a donde quieras.',
    imagen: '/Vehiculos/Q7.webp',
    hero: '/Modelos/Q7/Q7.avif',
    versiones: [{ nombre: 'Q7', motor: 'Nafta', carroceria: 'SUV' }],
  },
  {
    slug: 'q8',
    nombre: 'Q8',
    titulo: 'Audi Q8',
    bajada: 'El SUV coupé insignia de Audi y su versión más extrema, el RS Q8 Performance.',
    imagen: '/Vehiculos/Q8.webp',
    hero: '/Home/Q8-home.avif',
    versiones: [
      { nombre: 'Q8', motor: 'Nafta', carroceria: 'SUV' },
      { nombre: 'RS Q8 Performance', motor: 'Nafta', carroceria: 'SUV' },
    ],
  },
];

export const MOTORES: Motor[] = ['Nafta', 'Híbrido enchufable', 'Eléctrico'];
export const CARROCERIAS: Carroceria[] = ['Sportback', 'Sedán', 'Avant', 'SUV'];

export const TOTAL_VERSIONES = MODELOS.reduce((n, m) => n + m.versiones.length, 0);

export function getModelo(slug: string): Modelo | undefined {
  return MODELOS.find((m) => m.slug === slug.toLowerCase());
}

export function formatUSD(valor: number): string {
  return `U$D ${valor.toLocaleString('es-AR')}`;
}
