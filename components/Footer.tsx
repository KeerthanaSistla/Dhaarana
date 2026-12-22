import { MessageCircle } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#713b45] px-6 py-16 text-[#fbf7f0]">
      <div className="mx-auto grid max-w-325 gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-3xl tracking-[4px]">DHAARANA</h2>
          <p className="mt-2 text-[9px] tracking-[4px]">
            FASHION STUDIO
          </p>

          <p className="mt-6 max-w-xs text-xs leading-7 text-[#766e62]">
            Custom outfits for every celebration, wherever you are.
            Designed with care, created for you.
          </p>
        </div>

        <div>
          <h3 className="text-xl">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-xs text-[#766e62]">
            <a href="#home">Home</a>
            <a href="#about">Our Story</a>
            <a href="#services">What We Design</a>
            <a href="#process">How It Works</a>
            <a href="#contact">Book a Consultation</a>
          </div>
        </div>

        <div>
          <h3 className="text-xl">Connect With Us</h3>
          <p className="mt-5 text-xs leading-7 text-[#766e62]">
            Have an idea in mind? We would love to hear about it.
          </p>

          <div className="mt-5 flex gap-5">
          <a
              href="https://instagram.com/"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
          >
              <FaInstagram size={20} />
          </a>

          <a href="#contact" aria-label="WhatsApp">
              <MessageCircle size={20} />
          </a>
        </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-325 border-t border-[#d2c7b8] pt-7 text-center text-[10px] text-[#766e62]">
        © 2026 Dhaarana Fashion Studio. All rights reserved.
      </div>
    </footer>
  );
}
