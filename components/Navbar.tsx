
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["Our Story", "#about"],
  ["What We Design", "#services"],
  ["How It Works", "#process"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e1d7] bg-[#faf8f4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-350 items-center justify-between px-6 py-5 lg:px-12">
        <a href="#home" className="text-center">
          <span className="block font-serif text-2xl tracking-[5px]">
            DHAARANA
          </span>
          <span className="mt-1 block text-[9px] tracking-[5px]">
            FASHION STUDIO
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-[10px] uppercase tracking-[1.5px] transition hover:text-[#a17e55]"
            >
              {name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden border border-[#79664e] px-6 py-3 text-[10px] uppercase tracking-widest transition hover:bg-[#514638] hover:text-white lg:block"
        >
          Book Consultation
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-6 border-t border-[#e8e1d7] px-7 py-7 lg:hidden">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-widest"
            >
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
