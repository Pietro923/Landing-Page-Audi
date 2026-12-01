"use client"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { HORARIO_CORTO, SUCURSALES, whatsappLink } from "@/data/sucursales"

// Botón flotante de WhatsApp: lista los asesores comerciales de cada sucursal.
export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/30 transition-[transform,background-color] duration-200 hover:bg-[#20bd5a] active:scale-95"
          aria-label="Escribinos por WhatsApp"
        >
          <Image src="/Logos/whatsapp.svg" width={28} height={28} alt="" className="size-7" priority />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 overflow-hidden rounded-2xl border border-white/10 bg-[#191d24] p-0 text-white shadow-xl shadow-black/40"
        side="top"
        sideOffset={12}
        align="end"
      >
        <div className="border-b border-white/[0.08] px-5 py-4">
          <p className="text-base">Escribinos por WhatsApp</p>
          <p className="mt-1 text-sm text-gray-400">Elegí un asesor de tu sucursal</p>
        </div>
        {SUCURSALES.map((s) => (
          <div key={s.slug} className="border-b border-white/[0.08] py-2 last:border-b-0">
            <p className="px-5 pb-1 pt-2 text-xs text-gray-500">{s.nombre.replace("UB Motors ", "")}</p>
            {s.comerciales.map((c) => (
              <a
                key={c.whatsapp}
                href={whatsappLink(c.whatsapp, `Hola ${c.nombre.split(" ")[0]}, quiero consultar por un Audi.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between px-5 py-2.5 transition-colors hover:bg-white/[0.05]"
              >
                <span>
                  <span className="block text-sm">{c.nombre}</span>
                  <span className="block text-xs text-gray-400 tabular-nums">{c.telefono}</span>
                </span>
                <ArrowUpRight size={16} className="text-gray-500 group-hover:text-white" aria-hidden />
              </a>
            ))}
          </div>
        ))}
        <p className="bg-black/20 px-5 py-3 text-xs text-gray-400">{HORARIO_CORTO}</p>
      </PopoverContent>
    </Popover>
  )
}
