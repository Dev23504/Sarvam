
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Youtube,
  Sparkles,
  Globe,
  Heart
} from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()

  const socialLinks = [
    {
      icon: Instagram,
      href: 'https://www.instagram.com/sarvam_digitals1/',
      label: 'Instagram'
    },
    {
      icon: Youtube,
      href: 'https://youtube.com/@sarvamdigitals?si=xDaw8WMV9HQyu0hu',
      label: 'YouTube'
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/',
      label: 'LinkedIn'
    },
    {
      icon: MessageCircle,
      href: 'https://wa.me/918120476080',
      label: 'WhatsApp'
    },
    {
      icon: Mail,
      href: 'mailto:sarvamdigitals1@gmail.com',
      label: 'Email'
    }
  ]

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.portfolio'), path: '/portfolio' },
    { name: 'Contact', path: '/contact' }
  ]

  const services = [
    t('home.web'),
    t('home.commerce'),
    t('home.apps'),
    t('home.booking')
  ]

  return (
    <footer className="relative overflow-hidden bg-[#080d1b] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-indigo-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />

      <div className="section-wrap relative">

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/15 via-[#151d35] to-violet-500/10 p-7 sm:p-10 lg:p-12">

          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 md:flex-row md:items-center">

            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-semibold text-indigo-200">
                <Sparkles size={14} />
                Let's Build Something Amazing
              </div>

              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Have an idea?
                <span className="block bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                  Let's make it real.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                From creative websites to powerful digital solutions,
                let's bring your next big idea to life with SARVAM Digitals.
              </p>
            </div>

            <a
              href="https://wa.me/918120476080"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#10182c] transition duration-300 hover:-translate-y-1 hover:bg-indigo-100"
            >
              <MessageCircle size={18} />
              Start a Project
              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>
        </div>

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/10 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

          {/* Brand */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">

              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-600 shadow-lg shadow-indigo-500/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
                <span className="font-display text-2xl font-black text-white">
                  S.
                </span>
              </div>

              <div>
                <span className="block font-display text-2xl font-extrabold tracking-[-.06em]">
                  SARVAM
                </span>
                <span className="mt-0.5 block text-[9px] font-bold tracking-[.38em] text-indigo-300">
                  DIGITALS
                </span>
              </div>

            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-slate-400">
              {t('footer.description')}
            </p>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel={label !== 'Email' ? 'noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              Explore
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex items-center gap-2 text-sm text-slate-400 transition hover:translate-x-1 hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-indigo-400 opacity-0 transition group-hover:opacity-100" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              What We Do
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {services.map((service) => (
                <Link
                  key={service}
                  to="/services"
                  className="group flex items-center gap-2 text-sm text-slate-400 transition hover:translate-x-1 hover:text-white"
                >
                  <ArrowUpRight
                    size={14}
                    className="text-indigo-400 opacity-0 transition group-hover:opacity-100"
                  />
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-wide">
              Get In Touch
            </h3>

            <div className="mt-7 space-y-5">

              <a
                href="mailto:sarvamdigitals1@gmail.com"
                className="group flex items-start gap-3 text-sm text-slate-400 transition hover:text-white"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/5 text-indigo-300 transition group-hover:bg-indigo-500/15">
                  <Mail size={17} />
                </span>
                <span className="break-all pt-2">
                  sarvamdigitals1@gmail.com
                </span>
              </a>

              <a
                href="https://wa.me/918120476080"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 text-sm text-slate-400 transition hover:text-white"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/5 text-indigo-300 transition group-hover:bg-indigo-500/15">
                  <MessageCircle size={17} />
                </span>
                <span className="pt-2">
                  +91 81204 76080
                </span>
              </a>

              <div className="flex items-start gap-3 text-sm text-slate-400">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/5 text-indigo-300">
                  <MapPin size={17} />
                </span>
                <span className="pt-2">
                  {t('footer.location')}
                </span>
              </div>

            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-indigo-300 transition hover:gap-3 hover:text-white"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center">

          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-bold text-slate-300">
              SARVAM Digitals.
            </span>{' '}
            All rights reserved.
          </p>

          <div className="flex items-center gap-1.5">
            Crafted with
            <Heart size={13} className="fill-rose-500 text-rose-500" />
            for a digital world
          </div>

          <a
            href="https://sarvamdigitals.netlify.app/"
            className="inline-flex items-center gap-2 transition hover:text-indigo-300"
          >
            <Globe size={14} />
            sarvamdigitals.netlify.app
          </a>

        </div>

      </div>
    </footer>
  )
}
