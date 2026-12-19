import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="relative overflow-hidden bg-[#0b1020] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-indigo-600/15 blur-[100px]" />
      <div className="section-wrap relative py-16 sm:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white font-display text-xl font-extrabold text-[#101828]">S<span className="text-indigo-600">.</span></span>
              <span><span className="block font-display text-xl font-extrabold tracking-[-.06em]">SARVAM</span><span className="mt-1 block text-[9px] font-bold tracking-[.34em] text-slate-400">DIGITALS</span></span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">{t('footer.description')}</p>
            <div className="mt-6 flex gap-3">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-indigo-400 hover:bg-indigo-500/15 hover:text-white"><Instagram size={17} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-indigo-400 hover:bg-indigo-500/15 hover:text-white"><Linkedin size={17} /></a>
              <a href="mailto:hello@sarvamdigitals.com" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-indigo-400 hover:bg-indigo-500/15 hover:text-white"><Mail size={17} /></a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">{t('footer.navigate')}</h3>
            <div className="mt-6 flex flex-col gap-3.5 text-sm text-slate-400">
              <Link className="transition hover:text-white" to="/">{t('nav.home')}</Link>
              <Link className="transition hover:text-white" to="/services">{t('nav.services')}</Link>
              <Link className="transition hover:text-white" to="/portfolio">{t('nav.portfolio')}</Link>
              <Link className="transition hover:text-white" to="/pricing">{t('nav.pricing')}</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">{t('footer.services')}</h3>
            <div className="mt-6 flex flex-col gap-3.5 text-sm text-slate-400">
              <Link className="transition hover:text-white" to="/services">{t('home.web')}</Link>
              <Link className="transition hover:text-white" to="/services">{t('home.commerce')}</Link>
              <Link className="transition hover:text-white" to="/services">{t('home.apps')}</Link>
              <Link className="transition hover:text-white" to="/services">{t('home.booking')}</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">{t('footer.contact')}</h3>
            <div className="mt-6 space-y-4 text-sm text-slate-400">
              <a href="mailto:hello@sarvamdigitals.com" className="flex items-center gap-3 transition hover:text-white"><Mail size={16} className="text-indigo-300" /> hello@sarvamdigitals.com</a>
              <div className="flex items-center gap-3"><MapPin size={16} className="text-indigo-300" /> {t('footer.location')}</div>
              <Link to="/contact" className="inline-flex items-center gap-2 pt-1 font-semibold text-white hover:text-indigo-300">{t('nav.talk')} <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SARVAM Digitals. {t('footer.rights')}</p>
          <p>{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  )
}