// Sucursales, horario y asesores comerciales de UB Motors.
// Única fuente para navbar, footer, WhatsApp y páginas de cada sucursal.

export const HORARIO = 'Lunes a viernes, de 8 a 13 y de 14 a 18 h';
export const HORARIO_CORTO = 'Lun a vie · 8 a 13 y 14 a 18 h';

export interface Comercial {
  nombre: string;
  /** Formato para mostrar */
  telefono: string;
  /** Solo dígitos, para wa.me */
  whatsapp: string;
}

export interface Sucursal {
  slug: string;
  nombre: string;
  ciudad: string;
  direccion: string;
  email: string;
  telefono?: { label: string; numero: string };
  mapsUrl: string;
  mapsEmbed: string;
  hero: string;
  foto: string;
  href: string;
  comerciales: Comercial[];
}

export const SUCURSALES: Sucursal[] = [
  {
    slug: 'tucuman',
    nombre: 'UB Motors Tucumán',
    ciudad: 'San Miguel de Tucumán',
    direccion: 'Santiago del Estero 902',
    email: 'ventas@ubmotors.com.ar',
    telefono: { label: '0381 497-6908', numero: '+543814976908' },
    mapsUrl: 'https://maps.app.goo.gl/T5q3Wp6M3vaJyFka9',
    mapsEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.5315941683984!2d-65.2119034247788!3d-26.82303937670074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225c15fb405353%3A0xad7b5aca873ac31!2sUB%20Motors!5e0!3m2!1ses-419!2sar!4v1767719930491!5m2!1ses-419!2sar',
    hero: '/Concesionarios/centro/salon.JPG',
    foto: '/Concesionarios/centro/salon2.JPG',
    href: '/concesionarios/tucuman/centro',
    comerciales: [
      { nombre: 'Gonzalo Rojas', telefono: '+54 9 381 689-2192', whatsapp: '5493816892192' },
      { nombre: 'Pablo Salas', telefono: '+54 9 381 508-0469', whatsapp: '5493815080469' },
    ],
  },
  {
    slug: 'salta',
    nombre: 'UB Motors Salta',
    ciudad: 'Salta',
    direccion: 'Av. Belgrano 1050',
    email: 'salta@ubmotors.com.ar',
    mapsUrl: 'https://maps.app.goo.gl/NdJzWHRAxTDTK4Wz8',
    mapsEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3622.250254351405!2d-65.4195342248504!3d-24.78688287797744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc3006a2ab149%3A0x8c329e44218bb0!2sAudi%20Ub%20Motors%20Salta!5e0!3m2!1ses-419!2sar!4v1767122254894!5m2!1ses-419!2sar',
    hero: '/Concesionarios/salta/exterior.jpg',
    foto: '/Concesionarios/salta/sala.jpg',
    href: '/concesionarios/salta',
    comerciales: [{ nombre: 'Facundo Patrón', telefono: '+54 9 387 524-1850', whatsapp: '5493875241850' }],
  },
];

export const DUCATI_URL = 'https://www.ducatitucuman.com/';

// Ducati está oculto en todo el sitio hasta que la marca autorice mostrarla.
// Para volver a publicarlo: poner true. Controla la sección de Salta, los textos
// "También Ducati" y la empresa Masi S.A. en Grupo Pueble.
export const MOSTRAR_DUCATI = false;

// Postventa: línea por sucursal. Los números salen de la página de postventa del sitio;
// cuando haya WhatsApp de postventa, agregar `whatsapp` y el botón lo usa.
export interface ContactoPostventa {
  sucursal: string;
  telefono: string;
  tel: string;
  whatsapp?: string;
}
export const POSTVENTA: ContactoPostventa[] = [
  { sucursal: 'Tucumán', telefono: '(381) 430-8201', tel: '+543814308201' },
  { sucursal: 'Salta', telefono: '(387) 431-5001', tel: '+543874315001' },
];
export const EMAIL_POSTVENTA = 'celeste.lopez@ubmotors.com.ar';
export const EMAIL_REPUESTOS = 'repuestos@ubmotors.com.ar';

export function whatsappLink(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
