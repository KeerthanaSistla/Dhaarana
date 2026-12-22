
"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle, MessageCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const message = [
      "Hello Dhaarana Fashion Studio! I'd love to create a custom outfit.",
      "",
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Country: ${form.get("country")}`,
      `Outfit: ${form.get("outfit")}`,
      `Event date: ${form.get("date")}`,
      `Budget: ${form.get("budget")}`,
      `Inspiration: ${form.get("message")}`,
    ].join("\n");

    const whatsappNumber = "9100959180";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-[#f1e5dc] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-300 overflow-hidden bg-[#fbf7f0] shadow-sm md:grid-cols-2">

        <div className="relative flex min-h-125 flex-col justify-between overflow-hidden bg-[#713b45] p-9 text-white md:p-16">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20" />
          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/20" />

          <div className="relative z-10">
            <p className="mb-8 text-[10px] uppercase tracking-[4px] text-[#e6bba5]">
              We can't wait to hear your idea
            </p>

            <h2 className="text-5xl leading-tight md:text-6xl">
              So...
              <br />
              what are we
              <br />
              <span className="italic text-[#e6bba5]">
                dreaming up?
              </span>
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-8 text-white/75">
              A wedding outfit? A tiny birthday look? A family
              celebration? Tell us what's coming up.
              We'd love to be part of it.
            </p>
          </div>

          <div className="relative z-10 mt-12">
            <div className="flex items-center gap-3 text-[#e6bba5]">
              <MessageCircle size={20} />
              <span className="text-xs tracking-widest">
                Let's make something beautiful.
              </span>
            </div>

            <p className="mt-5 font-serif text-2xl italic">
              With love, Dhaarana ♡
            </p>
          </div>
        </div>

        <div className="p-8 md:p-14">
          <p className="eyebrow mb-4">A little introduction</p>

          <h3 className="text-3xl text-[#713b45]">
            Let's start with you.
          </h3>

          <p className="mt-3 text-xs leading-7 text-[#77645e]">
            Fill in a few details and tell us what you have in mind.
            We'll take it from there!
          </p>

          {submitted ? (
            <div className="mt-14 text-center">
              <CheckCircle className="mx-auto text-[#8b9871]" size={45} />
              <h4 className="mt-6 text-3xl text-[#713b45]">
                How exciting!
              </h4>
              <p className="mt-4 text-sm leading-7 text-[#77645e]">
                Your enquiry is ready in WhatsApp.
                Don't forget to press send!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <input
                required
                name="name"
                placeholder="Your lovely name *"
                className="w-full border-b border-[#ddcfc3] bg-transparent py-3 text-sm outline-none focus:border-[#713b45]"
              />

              <input
                required
                type="email"
                name="email"
                placeholder="Email address *"
                className="w-full border-b border-[#ddcfc3] bg-transparent py-3 text-sm outline-none focus:border-[#713b45]"
              />

              <input
                required
                name="country"
                placeholder="Where in the world are you? *"
                className="w-full border-b border-[#ddcfc3] bg-transparent py-3 text-sm outline-none focus:border-[#713b45]"
              />

              <select
                required
                name="outfit"
                defaultValue=""
                className="w-full border-b border-[#ddcfc3] bg-transparent py-3 text-sm text-[#77645e] outline-none"
              >
                <option value="" disabled>
                  What are we designing? *
                </option>
                <option>Infant outfits</option>
                <option>Men's outfits</option>
                <option>Women's outfits</option>
                <option>Family outfits</option>
              </select>

              <input
                required
                type="date"
                name="date"
                aria-label="Event date"
                className="w-full border-b border-[#ddcfc3] bg-transparent py-3 text-sm outline-none"
              />

              <input
                name="budget"
                placeholder="Your approximate budget"
                className="w-full border-b border-[#ddcfc3] bg-transparent py-3 text-sm outline-none focus:border-[#713b45]"
              />

              <textarea
                required
                name="message"
                rows={3}
                placeholder="Tell us about your dream outfit, colours, inspiration..."
                className="w-full resize-none border-b border-[#ddcfc3] bg-transparent py-3 text-sm outline-none focus:border-[#713b45]"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#713b45] px-7 py-4 text-[10px] uppercase tracking-[2px] text-white transition hover:bg-[#9a5d61]"
              >
                Send My Enquiry <ArrowRight size={15} />
              </button>

              <p className="text-[10px] leading-5 text-[#938478]">
                Your enquiry will open in WhatsApp. Review and send
                the message to reach us.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
