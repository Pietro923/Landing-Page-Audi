'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Color } from '@/data/versiones';

// Selector de colores: muestra la foto del auto en el color elegido.
export default function ColorPicker({ colores, modelo }: { colores: Color[]; modelo: string }) {
  const [activo, setActivo] = useState(0);
  const color = colores[activo];

  return (
    <div className="mx-auto max-w-screen-lg text-center">
      {color.foto && (
        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl md:aspect-video">
          <Image src={color.foto} alt={`Audi ${modelo} en ${color.nombre}`} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover scale-125 md:scale-150" />
        </div>
      )}
      <p className="mb-4 text-gray-300">{color.nombre}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {colores.map((c, i) => (
          <button
            key={c.nombre}
            type="button"
            onClick={() => setActivo(i)}
            aria-label={c.nombre}
            aria-pressed={i === activo}
            className={`size-9 rounded-full border-2 transition-colors ${i === activo ? 'border-white' : 'border-white/20 hover:border-white/50'}`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
    </div>
  );
}
