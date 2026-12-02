"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  {
    title: "Nuevo Audi Q5",
    subtitle: "SUV y Sportback, ahora también SQ5",
    link: "/modelos/q5",
    imageDesktop: "/Hero/Q5-desktop.jpg",
    imageMobile: "/Hero/Q5-mobile.jpg",
  },
  {
    title: "Audi A5",
    subtitle: "Sedán, Avant y los nuevos RS 5 híbridos",
    link: "/modelos/a5",
    imageDesktop: "/Hero/A5.jpg",
    imageMobile: "/Hero/A5.jpg",
  },
];

// Hero a pantalla completa al estilo audi.com.ar: título abajo a la izquierda,
// un único botón por slide y paginación discreta.
export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative h-[100svh] overflow-hidden bg-black" aria-roledescription="carrusel">
      <div className="h-full overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={slide.title} className="relative h-full min-w-0 flex-[0_0_100%]">
              <Image
                src={slide.imageDesktop}
                alt={slide.title}
                fill
                className="hidden object-cover md:block"
                priority={index === 0}
                sizes="100vw"
              />
              <Image
                src={slide.imageMobile}
                alt={slide.title}
                fill
                className="object-cover md:hidden"
                priority={index === 0}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-black/40" />

              <div className="relative z-10 mx-auto flex h-full max-w-screen-2xl flex-col items-center justify-end px-6 pb-24 text-center text-white md:pb-28">
                <h1 className="mb-3 text-5xl font-light tracking-tight md:text-6xl">{slide.title}</h1>
                <p className="mb-8 text-lg text-gray-200 md:text-xl">{slide.subtitle}</p>
                <div>
                  <Link href={slide.link} className="btn btn-primary">
                    Ver modelo
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              selected === index ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Ver ${slide.title}`}
            aria-current={selected === index}
          />
        ))}
      </div>
    </section>
  );
}
