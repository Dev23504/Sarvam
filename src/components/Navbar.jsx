import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X, Languages } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage || i18n.language
  const isHinglish = language.startsWith('hi')

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/portfolio', label: t('nav.portfolio') },
    { to: '/pricing', label: t('nav.pricing') },
  ]

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang)
    setLanguageOpen(false)
    setMenuOpen(false)
  }

  const navClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <nav className="section-wrap flex h-[76px] items-center justify-between">
        <Link to="/" onClick={() => setMenuOpen(false)} className="group flex items-center gap-2.5" aria-label="SARVAM Digitals home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#101828] font-display text-lg font-extrabold text-white transition-transform group-hover:rotate-[-6deg]">S<span className="text-sky-300">.</span></span>
          <span className="leading-none">
            <span className="block font-display text-[19px] font-extrabold tracking-[-.06em] text-[#101828]">SARVAM</span>
            <span className="mt-1 block text-[9px] font-bold tracking-[.34em] text-slate-500">DIGITALS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navClass}>{link.label}</NavLink>)}
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <div className="relative">
            <button onClick={() => setLanguageOpen(!languageOpen)} aria-expanded={languageOpen} className="flex items-center gap-2 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600">
              <Languages size={15} /> {isHinglish ? 'Hinglish' : 'English'} <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {languageOpen && (
                <motion.div initial={{ opacity: 0, y: 8, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} className="absolute right-0 top-12 w-36 rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl">
                  <button onClick={() => changeLanguage('en')} className={`w-full rounded-lg px-3 py-2.5 text-left text-sm ${!isHinglish ? 'bg-indigo-50 font-bold text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>English</button>
                  <button onClick={() => changeLanguage('hi')} className={`w-full rounded-lg px-3 py-2.5 text-left text-sm ${isHinglish ? 'bg-indigo-50 font-bold text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>Hinglish</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#101828] px-5 py-3 text-xs font-bold text-white transition hover:bg-indigo-600">
            {t('nav.talk')} <ArrowUpRight size={15} />
          </Link>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-800 lg:hidden" aria-label={menuOpen ? t('nav.close') : t('nav.menu')} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
            <div className="section-wrap flex flex-col gap-1 py-4">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700'}`}>{link.label}</NavLink>
              ))}
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Language</span>
                <div className="flex rounded-full bg-slate-100 p-1">
                  <button onClick={() => changeLanguage('en')} className={`rounded-full px-3 py-2 text-xs font-bold ${!isHinglish ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'}`}>English</button>
                  <button onClick={() => changeLanguage('hi')} className={`rounded-full px-3 py-2 text-xs font-bold ${isHinglish ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'}`}>Hinglish</button>
                </div>
              </div>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#101828] px-5 py-3.5 text-sm font-bold text-white">{t('nav.talk')} <ArrowUpRight size={16} /></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}