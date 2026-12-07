import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-xl">
      <nav className="container-width flex h-[76px] items-center justify-between">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="SARVAM Digitals Home"
          className="flex shrink-0 items-center"
        >
          <img
            src="/Sarvam-logo.png"
            alt="SARVAM Digitals"
            className="h-[68px] w-[110px] object-contain sm:w-[125px]"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative py-2 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? "text-[#087f9c]"
                    : "text-gray-600 hover:text-[#087f9c]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#08a9c5]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <Link
          to="/get-quote"
          className="hidden items-center gap-2 rounded-full bg-[#087f9c] px-5 py-3 text-[13px] font-bold text-white shadow-lg shadow-cyan-900/10 transition hover:-translate-y-0.5 hover:bg-[#056b85] md:inline-flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-[#12334b] transition hover:bg-gray-50 md:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 pb-6 pt-3 shadow-xl md:hidden">
          <div className="container-width flex flex-col">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-b border-gray-100 py-4 text-sm font-semibold ${
                    isActive ? "text-[#087f9c]" : "text-gray-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/get-quote"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#087f9c] px-5 py-3.5 text-sm font-bold text-white"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;