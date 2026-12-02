"use client"

import { Code, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const socialLinks = [
  { name: "Portfolio", icon: ExternalLink, href: "https://pietrocode.com" },
  { name: "GitHub", icon: Github, href: "https://github.com/Pietro923" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/in/pietrobonacossa" },
  { name: "Email", icon: Mail, href: "mailto:jpbonacossa@gmail.com" },
];

export function PietroButton() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className="inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-white"
          aria-label="Información del desarrollador"
        >
          <Code className="size-4" />
          Desarrollado por Pietro
        </button>
      </PopoverTrigger>

      <PopoverContent
        className="w-72 rounded-2xl border border-white/10 bg-[#191d24] p-5 text-white shadow-xl shadow-black/40"
        side="top"
        sideOffset={12}
        align="center"
      >
        <p className="text-center text-base">Pietro Bonacossa</p>
        <p className="mb-4 text-center text-sm text-gray-400">Full stack developer</p>
        <div className="grid grid-cols-2 gap-2">
          {socialLinks.map(({ name, icon: Icon, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-sm text-gray-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Icon className="size-4 text-gray-400" />
              {name}
            </a>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
