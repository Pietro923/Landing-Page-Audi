import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hay otro package-lock.json en la carpeta del usuario; fijamos la raíz del proyecto.
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      // Modelos discontinuados. Ojo: el matching de redirects no distingue
      // mayúsculas, así que no redirigir /modelos/A3 -> /modelos/a3 (sería un bucle).
      ...["a1", "q2"].map((m) => ({
        source: `/modelos/${m}`,
        destination: "/modelos",
        permanent: true,
      })),
      // La lista de concesionarios vive en Nosotros.
      { source: "/concesionarios", destination: "/nosotros#concesionarios", permanent: true },
      { source: "/AudiLounge", destination: "/", permanent: true },
      { source: "/concesionarios/tucuman/yerba-buena", destination: "/nosotros#concesionarios", permanent: true },
      // URLs del sitio WordPress anterior.
      { source: "/todos-los-modelos-2", destination: "/modelos", permanent: true },
    ];
  },
};

export default nextConfig;
