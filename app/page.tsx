
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Craft from "@/components/Craft";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#fbf7f0] text-[#382c29]">

      {/* Announcement */}
      <div className="bg-[#713b45] px-4 py-3 text-center text-[9px] tracking-[2px] text-white md:text-[10px]">
        A LITTLE TRADITION. A LOT OF YOU. ♡ CUSTOM OUTFITS DELIVERED WORLDWIDE.
      </div>

      <Navbar />

      <Hero />

      {/* Brand story */}
      <section id="about" className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-287.5 items-center gap-14 md:grid-cols-2">


          <div className="relative mx-auto w-full max-w-120 pb-12 pr-10">

            {/* Main fashion photograph */}
            <div className="relative aspect-4/5 overflow-hidden bg-[#e9d4ca]">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000"
                alt="Indian traditional fashion editorial"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Small decorative photograph */}
            <div className="absolute -bottom-2 -left-8 h-44 w-36 overflow-hidden border-[6px] border-[#fbf7f0] shadow-xl md:h-56 md:w-44">
              <img
                src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=600"
                alt="Traditional fashion details"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Love note */}
            <div className="absolute bottom-0 right-0 z-10 bg-[#e9d4ca] p-5 shadow-lg md:p-7">
              <p className="font-serif text-2xl italic leading-snug text-[#713b45] md:text-3xl">
                Made with
                <br />
                a little extra
                <br />
                love ♡
              </p>
            </div>

          </div>


          <div>
            <p className="eyebrow mb-5">A note from our studio</p>

            <h2 className="text-5xl leading-tight text-[#713b45] md:text-6xl">
              India is closer
              <br />
              <span className="italic">than you think.</span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#77645e]">
              Living abroad shouldn't mean missing out on the
              beauty of a custom Indian outfit. And planning
              something special shouldn't mean endless calls,
              confusing choices or coordinating with multiple people.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#77645e]">
              At Dhaarana Fashion Studio, we make the journey
              personal and simple. From the first inspiration
              picture to the finished outfit at your doorstep,
              we're here to guide you through every little detail.
            </p>

            <p className="mt-6 font-serif text-2xl italic text-[#bd735b]">
              Your vision. Our hands. One beautiful creation.
            </p>
          </div>
        </div>
      </section>

      <Services />

      {/* Occasion section */}
      <section className="relative overflow-hidden bg-[#eadbd3] px-6 py-24 md:px-12 md:py-32">
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full border border-[#c99e8c]" />

        <div className="relative mx-auto grid max-w-300 items-center gap-12 md:grid-cols-2">

          <div>
            <p className="eyebrow mb-5">The reason we're here</p>

            <h2 className="text-5xl leading-tight text-[#713b45] md:text-6xl">
              Some days
              <br />
              deserve an
              <br />
              <span className="italic">extra special outfit.</span>
            </h2>

            <p className="mt-8 text-sm leading-8 text-[#77645e]">
              The wedding you've been waiting for. The little
              one's first birthday. A family reunion after years
              apart. A festive evening with everyone you love.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#77645e]">
              Whatever the occasion, we want your outfit to be
              part of the memory. Share your inspiration,
              event date and budget, and let's bring it together.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 bg-[#713b45] px-7 py-4 text-[10px] uppercase tracking-[2px] text-white"
            >
              Plan Your Celebration <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div
              className="mt-12 aspect-3/4 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800')",
              }}
            />
            <div
              className="aspect-3/4 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800')",
              }}
            />
          </div>
        </div>
      </section>

      <Craft />

      {/* Budget section */}
      <section className="px-6 py-24 text-center md:py-32">
        <div className="mx-auto max-w-212.5">

          <p className="eyebrow mb-6">Good design meets thoughtful choices</p>

          <h2 className="text-5xl leading-tight text-[#713b45] md:text-6xl">
            Your dream look.
            <br />
            <span className="italic">Your kind of budget.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#77645e]">
            Beautiful doesn't have to mean unreasonable.
            We work with you to choose fabrics, detailing
            and finishes that fit your budget without
            losing sight of the look you imagined.
          </p>

          <div className="mx-auto mt-9 h-px w-20 bg-[#bd735b]" />

          <p className="mt-7 font-serif text-2xl italic text-[#bd735b]">
            Because the best outfit is one you feel wonderful in.
          </p>
        </div>
      </section>

      <Process />

      <Contact />

      <Footer />

    </main>
  );
}
