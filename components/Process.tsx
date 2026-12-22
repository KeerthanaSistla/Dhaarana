
import {
  MessageCircle,
  Palette,
  Scissors,
  PackageCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell us the dream",
    description:
      "A Pinterest board? A saved Instagram post? A design you've imagined in your head? Send it all our way. Tell us about your event, date and budget.",
    Icon: MessageCircle,
  },
  {
    number: "02",
    title: "Let's play with possibilities",
    description:
      "Explore fabrics, colours, silhouettes and details with our guidance. Together, we'll shape an outfit that matches your vision.",
    Icon: Palette,
  },
  {
    number: "03",
    title: "A little magic happens",
    description:
      "Your design takes shape through careful tailoring and thoughtful finishing. Every detail gets the attention it deserves.",
    Icon: Scissors,
  },
  {
    number: "04",
    title: "A happy parcel arrives!",
    description:
      "Your finished outfit is carefully prepared and shipped to your doorstep, wherever in the world your celebration awaits.",
    Icon: PackageCheck,
  },
];

export default function Process() {
  return (
    <section id="process" className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-312.5">

        <div className="mb-20 text-center">
          <p className="eyebrow mb-5">Easy as one, two, three... four!</p>

          <h2 className="text-5xl text-[#713b45] md:text-6xl">
            Your outfit journey,
            <br />
            <span className="italic">without the chaos.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#77645e]">
            You dream it. We help bring it to life.
            No chasing tailors, no coordinating suppliers,
            no unnecessary stress.
          </p>
        </div>

        <div className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, title, description, Icon }, index) => (
            <div key={number} className="relative">

              <div className="mb-7 flex items-center justify-between">
                <span className="font-serif text-6xl italic text-[#d8b8a5]">
                  {number}
                </span>

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f0e3d9] text-[#713b45]">
                  <Icon size={23} strokeWidth={1.4} />
                </div>
              </div>

              <div className="h-px w-full bg-[#d8c8b9]" />

              <h3 className="mt-7 text-2xl text-[#713b45]">
                {title}
              </h3>

              <p className="mt-4 text-xs leading-7 text-[#77645e]">
                {description}
              </p>

              {index !== 3 && (
                <div className="absolute -right-3 top-6 hidden text-[#c18e80] lg:block">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 bg-[#f1e5dc] px-7 py-10 text-center md:px-16">
          <p className="font-serif text-3xl italic text-[#713b45] md:text-4xl">
            Your only job? Look forward to the celebration.
          </p>
          <a
            href="#contact"
            className="mt-7 inline-block bg-[#713b45] px-8 py-4 text-[10px] uppercase tracking-[2px] text-white transition hover:bg-[#9a5d61]"
          >
            Start Your Outfit Journey
          </a>
        </div>
      </div>
    </section>
  );
}
