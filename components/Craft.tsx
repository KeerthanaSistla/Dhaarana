
"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Scissors } from "lucide-react";

const details = [
  {
    title: "The Fabric Story",
    text: "Silks, soft textures, beautiful colours and materials chosen around your vision.",
    image:
      "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=900",
    icon: Sparkles,
  },
  {
    title: "Little Details, Big Love",
    text: "Embroidery, finishing touches and thoughtful detailing that make an outfit yours.",
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=900",
    icon: Heart,
  },
  {
    title: "Made to Feel Right",
    text: "Every design is tailored around your preferences, measurements and occasion.",
    image:
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=900",
    icon: Scissors,
  },
];

export default function Craft() {
  return (
    <section className="overflow-hidden bg-[#713b45] px-6 py-24 text-[#fbf7f0] md:px-12 md:py-32">
      <div className="mx-auto max-w-325">

        <div className="mb-16 text-center">
          <p className="mb-5 text-[10px] uppercase tracking-[4px] text-[#e6bba5]">
            It's all in the details
          </p>

          <h2 className="text-5xl leading-tight md:text-6xl">
            A little fabric.
            <br />
            <span className="italic text-[#e8bba9]">
              A lot of magic.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70">
            The beauty of a custom outfit lies in all the little
            decisions. The texture, the colour, the silhouette,
            the finishing. We love every part of the process.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {details.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <div className="overflow-hidden">
                  <div
                    className="aspect-5/4 bg-cover bg-center transition duration-700 hover:scale-105"
                    style={{
                      backgroundImage: `url('${item.image}')`,
                    }}
                  />
                </div>

                <div className="mt-7 flex items-center gap-3">
                  <Icon size={19} className="text-[#e8bba9]" />
                  <h3 className="text-2xl">{item.title}</h3>
                </div>

                <p className="mt-4 text-xs leading-7 text-white/70">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
