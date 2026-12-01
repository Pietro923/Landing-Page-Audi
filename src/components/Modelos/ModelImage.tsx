import Image from 'next/image';
import type { Modelo } from '@/data/modelos';

// Imagen recortada del modelo. Si todavía no hay foto cargada (p. ej. Q6 e-tron),
// muestra el nombre del modelo en grande en lugar de una imagen rota.
export default function ModelImage({
  modelo,
  sizes = '(max-width: 768px) 80vw, 320px',
  className = 'object-contain',
  priority = false,
}: {
  modelo: Modelo;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  if (!modelo.imagen) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="select-none text-6xl font-normal tracking-tight text-white/15 md:text-6xl">
          {modelo.nombre}
        </span>
      </div>
    );
  }
  return (
    <Image
      src={modelo.imagen}
      alt={modelo.titulo}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
    />
  );
}
