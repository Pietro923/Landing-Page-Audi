import Image from "next/image";
import { EMPRESAS } from "@/data/grupo-pueble";

// Carrusel de logos que corre sin parar. Se pausa solo mientras el mouse está encima
// (o con el foco del teclado dentro). Cada logo lleva a la web o al Instagram de la empresa.
// La lista se duplica para que el bucle no tenga saltos; la copia es invisible para lectores de pantalla.
export default function LogoMarquee() {
  const render = (copia: 0 | 1) =>
    EMPRESAS.map((e) => (
      <li key={`${copia}-${e.id}`} className="shrink-0">
        <a
          href={e.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={copia === 1 ? -1 : undefined}
          aria-label={`${e.nombre} (se abre en una pestaña nueva)`}
          title={e.nombre}
          className={`flex h-24 w-48 items-center justify-center rounded-2xl p-5 transition-opacity ${e.logoClaro ? "bg-[#2a2f38]" : "bg-white"} duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
        >
          <Image
            src={e.logo}
            alt=""
            width={160}
            height={64}
            className="h-full w-full object-contain"
          />
        </a>
      </li>
    ));

  return (
    <section aria-label="Empresas de Grupo Pueble" className="border-y border-white/[0.08] bg-[#0b0d11] py-10">
      <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max gap-4 pr-4">
          <ul className="flex gap-4">{render(0)}</ul>
          <ul className="flex gap-4" aria-hidden>
            {render(1)}
          </ul>
        </div>
      </div>
    </section>
  );
}
