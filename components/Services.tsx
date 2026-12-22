
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Little Celebrations",
    category: "INFANTS",
    description:
      "Tiny outfits for the tiniest milestones. From naming ceremonies to first birthdays, let's make their special day even sweeter.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1000",
    color: "bg-[#e9d4ca]",
  },
  {
    number: "02",
    title: "The Gentleman's Edit",
    category: "MEN",
    description:
      "From understated elegance to celebration-ready statement pieces. Traditional and Indo-Western looks, made your way.",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000",
    color: "bg-[#d9dfd0]",
  },
  {
    number: "03",
    title: "Her Signature Look",
    category: "WOMEN",
    description:
      "Dreamy silhouettes, thoughtful details and beautiful fabrics. An outfit that feels like you, only dressed for the occasion.",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000",
    color: "bg-[#e9d9dc]",
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-325">

        <div className="mb-16 grid items-end gap-6 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-5">A little something for everyone</p>
            <h2 className="text-5xl leading-tight text-[#713b45] md:text-6xl">
              Three worlds.
              <br />
              <span className="italic">Endless possibilities.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-[#77645e] md:justify-self-end">
            Whether it's your little one's first celebration,
            a wedding day or a festive family gathering,
            we create outfits that belong to your story.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group"
            >
              <div className={`relative overflow-hidden ${service.color}`}>
                <div className="absolute left-5 top-5 z-10 rounded-full bg-[#fbf7f0]/90 px-4 py-2">
                  <span className="text-[9px] tracking-[2px]">
                    {service.category}
                  </span>
                </div>

                <div
                  className="aspect-4/5 bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#fbf7f0] text-[#713b45] transition group-hover:rotate-45">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="pt-6">
                <div className="mb-3 text-[10px] tracking-[3px] text-[#bd735b]">
                  {service.number} / MADE JUST FOR YOU
                </div>

                <h3 className="text-3xl text-[#713b45]">
                  {service.title}
                </h3>

                <p className="mt-4 text-xs leading-7 text-[#77645e]">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-block border-b border-[#bd735b] pb-2 text-[10px] uppercase tracking-[2px] text-[#713b45]"
                >
                  Let's create yours
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
