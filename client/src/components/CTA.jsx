import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { contactDetails } from "../data/contact";

function CTA() {
  return (
    <section className="container-width py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[28px] bg-[#211842] px-7 py-14 text-center md:px-16 md:py-20">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.08] soft-grid" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-violet-200">
            <Sparkles size={14} />
            Have a project in mind?
          </div>

          <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-6xl">
            Let's turn your
            <span className="block text-violet-300">ideas into reality.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Tell us what you are planning. Let's create something meaningful
            for your business and take your digital presence forward.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/get-quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-violet-800 transition hover:-translate-y-1 hover:bg-violet-50 sm:w-auto"
            >
              Start Your Project
              <ArrowUpRight size={18} />
            </Link>

            <a
              href={contactDetails.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;