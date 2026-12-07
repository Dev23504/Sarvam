import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { contactDetails } from "../data/contact";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];

function Footer() {
  return (
    <footer className="bg-[#082b45] text-white">
      <div className="container-width py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/sarvam-logo.png"
                alt="SARVAM Digitals"
                className="h-auto w-44 rounded-xl bg-white object-contain p-2"
              />
            </Link>

            <h2 className="mt-7 max-w-md text-3xl font-bold leading-tight md:text-4xl">
              Let's build something
              <span className="text-cyan-400"> meaningful.</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
              We create digital experiences that help businesses grow,
              connect and stand out online.
            </p>

            <a
              href={contactDetails.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SARVAM Digitals on Instagram"
              className="mt-7 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:border-cyan-400 hover:bg-cyan-500 hover:text-[#082b45]"
            >
              <Instagram size={19} />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-bold">Explore</h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 transition hover:text-cyan-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold">Get in Touch</h3>

            <div className="mt-6 space-y-5">
              <a
                href={`mailto:${contactDetails.email}`}
                className="flex items-start gap-3 text-sm text-white/60 transition hover:text-white"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-cyan-400" />
                <span className="break-all">{contactDetails.email}</span>
              </a>

              <a
                href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-white/60 transition hover:text-white"
              >
                <Phone size={17} className="shrink-0 text-cyan-400" />
                {contactDetails.phone}
              </a>

              <div className="flex items-center gap-3 text-sm text-white/60">
                <MapPin size={17} className="shrink-0 text-cyan-400" />
                {contactDetails.location}
              </div>
            </div>

            <Link
              to="/get-quote"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
            >
              Start a Project
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} SARVAM Digitals. All rights reserved.
          </p>

          <p>Designed with purpose. Built for growth.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;