
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f4e9df]"
    >
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#d5b9a9] opacity-60" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#d5b9a9] opacity-60" />

      <div className="mx-auto grid max-w-350 items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-14 md:py-24">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#c9a99a] px-4 py-2">
            <Sparkles size={13} className="text-[#a36a59]" />
            <span className="text-[9px] uppercase tracking-[2px]">
              A little tradition. A lot of you.
            </span>
          </div>

          <h1 className="text-5xl leading-[1.12] text-[#713b45] sm:text-6xl lg:text-[76px]">
            Not just an
            <br />
            outfit.
            <br />
            <span className="italic text-[#bd735b]">
              A feeling.
            </span>
          </h1>

          <p className="mt-8 max-w-117.5 text-sm leading-8 text-[#77645e]">
            The butterflies before a celebration. The little details
            you have imagined for months. The outfit that feels
            unmistakably you.
          </p>

          <p className="mt-4 max-w-112.5 text-sm leading-8 text-[#77645e]">
            We bring your custom Indian and Indo-Western outfit
            dreams to life, from India to wherever your story takes you.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#713b45] px-7 py-4 text-[10px] uppercase tracking-[2px] text-white transition hover:bg-[#9a5d61]"
            >
              Let's Design Together
              <ArrowRight size={15} />
            </a>

            <a
              href="#services"
              className="text-[10px] uppercase tracking-[2px] text-[#713b45] underline underline-offset-8"
            >
              Explore the Studio
            </a>
          </div>

          <p className="mt-12 font-serif text-xl italic text-[#a77d6e]">
            Designed with love, stitched with meaning.
          </p>
        </motion.div>

        {/* Right image composition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="relative mx-auto w-full max-w-137.5"
        >
          <div className="relative ml-auto h-120 w-[85%] overflow-hidden rounded-t-full md:h-155">
            <div
              className="h-full w-full bg-cover bg-center transition duration-1000 hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200')",
              }}
            />
          </div>

          {/* Floating detail image */}
          <div className="absolute -bottom-4 left-0 h-48 w-40 rotate-[-7deg] overflow-hidden border-[7px] border-[#fbf7f0] shadow-xl md:h-60 md:w-48">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=600')",
              }}
            />
          </div>

          {/* Floating note */}
          <div className="absolute right-0 top-12 rotate-6 bg-[#f9f1e6] p-5 shadow-lg md:-right-4">
            <p className="font-serif text-xl italic text-[#713b45]">
              Made for
            </p>
            <p className="font-serif text-xl italic text-[#713b45]">
              your moment ♡
            </p>
          </div>

          <div className="absolute -left-2 top-10 z-0 h-28 w-28 rounded-full border border-[#c18e80]" />
        </motion.div>
      </div>

      <div className="flex items-center justify-center gap-3 border-t border-[#e4d3c6] py-5">
        <ArrowDown size={13} />
        <span className="text-[9px] uppercase tracking-[4px]">
          A world of custom possibilities awaits
        </span>
      </div>
    </section>
  );
}
