"use client"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useState, type ReactNode } from "react"
import { ArrowLeft, ChevronRight, Mail, MessageSquare, Package, Phone, Wrench } from "lucide-react"
import Image from "next/image"
import {
  EMAIL_REPUESTOS,
  HORARIO_CORTO,
  POSTVENTA,
  SUCURSALES,
  whatsappLink,
} from "@/data/sucursales"

type Vista = "inicio" | "comercial" | "postventa" | "repuestos"

const categorias: { id: Exclude<Vista, "inicio">; titulo: string; descripcion: string; icono: ReactNode }[] = [
  {
    id: "comercial",
    titulo: "Asesor comercial",
    descripcion: "Consultas sobre modelos, financiación y test drive",
    icono: <MessageSquare className="size-5 text-green-600" />,
  },
  {
    id: "postventa",
    titulo: "Postventa",
    descripcion: "Agendá tu service y consultas técnicas",
    icono: <Wrench className="size-5 text-green-600" />,
  },
  {
    id: "repuestos",
    titulo: "Repuestos",
    descripcion: "Piezas y accesorios originales",
    icono: <Package className="size-5 text-green-600" />,
  },
]

const titulos: Record<Vista, string> = {
  inicio: "¿En qué podemos ayudarte hoy?",
  comercial: "Asesor comercial",
  postventa: "Postventa",
  repuestos: "Repuestos",
}

function Fila({
  href,
  titulo,
  detalle,
  onClick,
  icono,
}: {
  href: string
  titulo: string
  detalle: string
  onClick: () => void
  icono: ReactNode
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      onClick={onClick}
      className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 transition-colors group-hover:bg-green-100">
        {icono}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-gray-800">{titulo}</span>
        <span className="block truncate text-xs text-gray-500 tabular-nums">{detalle}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-gray-400 transition-colors group-hover:text-green-600" />
    </a>
  )
}

export function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [vista, setVista] = useState<Vista>("inicio")

  const cerrar = () => {
    setIsOpen(false)
    setVista("inicio")
  }

  return (
    <Popover
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open)
        if (!open) setVista("inicio")
      }}
    >
      <PopoverTrigger asChild>
        <button
          className="group fixed bottom-6 right-6 z-40 flex items-center justify-center rounded-full bg-green-500 p-3 text-white shadow-lg shadow-black/30 transition-colors duration-200 hover:bg-green-600 md:p-4"
          aria-label="Contactar por WhatsApp"
        >
          <Image src="/Logos/whatsapp.svg" width={28} height={28} alt="" className="size-6 md:size-7" priority />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-[max-width,margin] duration-300 group-hover:ml-2 group-hover:max-w-xs md:text-base">
            ¿Necesitás ayuda?
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 overflow-hidden rounded-xl border-0 bg-white p-0 shadow-xl"
        side="top"
        sideOffset={16}
        align="end"
      >
        <div className="rounded-t-xl bg-green-600 p-4 text-white">
          <div className="flex items-center gap-2">
            {vista !== "inicio" && (
              <button
                onClick={() => setVista("inicio")}
                className="-ml-1 rounded-full p-1 transition-colors hover:bg-white/15"
                aria-label="Volver"
              >
                <ArrowLeft className="size-4" />
              </button>
            )}
            <h3 className="text-lg font-medium">
              {vista === "inicio" ? (
                <>
                  Hola, somos <span className="italic">UB Motors</span>
                </>
              ) : (
                titulos[vista]
              )}
            </h3>
          </div>
          {vista === "inicio" && <p className="mt-1 text-sm text-green-100">{titulos.inicio}</p>}
        </div>

        <div className="divide-y divide-gray-100">
          {vista === "inicio" &&
            categorias.map((c) => (
              <button
                key={c.id}
                onClick={() => setVista(c.id)}
                className="group flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-gray-50"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-50 transition-colors group-hover:bg-green-100">
                  {c.icono}
                </span>
                <span className="flex-1">
                  <span className="block font-medium text-gray-800 transition-colors group-hover:text-green-600">
                    {c.titulo}
                  </span>
                  <span className="mt-0.5 block text-sm text-gray-500">{c.descripcion}</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-gray-400 transition-colors group-hover:text-green-500" />
              </button>
            ))}

          {vista === "comercial" &&
            SUCURSALES.map((s) => (
              <div key={s.slug}>
                <p className="bg-gray-50 px-4 py-2 text-xs font-medium text-gray-500">
                  {s.nombre.replace("UB Motors ", "")}
                </p>
                {s.comerciales.map((c) => (
                  <Fila
                    key={c.whatsapp}
                    href={whatsappLink(c.whatsapp, `Hola ${c.nombre.split(" ")[0]}, quiero consultar por un Audi.`)}
                    titulo={c.nombre}
                    detalle={c.telefono}
                    onClick={cerrar}
                    icono={<MessageSquare className="size-4" />}
                  />
                ))}
              </div>
            ))}

          {vista === "postventa" &&
            // Repuestos tiene su propia categoría: acá van las citas de service.
            POSTVENTA.filter((p) => p.rol !== "Repuestos").map((p) => (
              <Fila
                key={p.whatsapp}
                href={whatsappLink(p.whatsapp, `Hola ${p.nombre.split(" ")[0]}, quiero hacer una consulta de postventa.`)}
                titulo={`${p.nombre} · ${p.rol}`}
                detalle={p.telefono}
                onClick={cerrar}
                icono={<Phone className="size-4" />}
              />
            ))}

          {vista === "repuestos" && (
            <>
              {POSTVENTA.filter((p) => p.rol === "Repuestos").map((p) => (
                <Fila
                  key={p.whatsapp}
                  href={whatsappLink(p.whatsapp, `Hola ${p.nombre.split(" ")[0]}, quiero consultar por un repuesto.`)}
                  titulo={p.nombre}
                  detalle={p.telefono}
                  onClick={cerrar}
                  icono={<MessageSquare className="size-4" />}
                />
              ))}
              <Fila
                href={`mailto:${EMAIL_REPUESTOS}`}
                titulo="Escribir a repuestos"
                detalle={EMAIL_REPUESTOS}
                onClick={cerrar}
                icono={<Mail className="size-4" />}
              />
            </>
          )}
        </div>

        <div className="border-t border-gray-100 bg-gray-50 p-3 text-center text-xs text-gray-500">
          Horario de atención: {HORARIO_CORTO}
        </div>
      </PopoverContent>
    </Popover>
  )
}
