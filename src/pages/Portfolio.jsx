import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowUpRight, Layers3, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function Portfolio() {
  const { t } = useTranslation()
  return (
    <PageTransition>
      <section className="bg-[#0b1020] py-20 text-white sm:py-28">
        <div className="section-wrap">
          <span className="eyebrow !text-sky-300">{t('portfolio.eyebrow')}</span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-.06em] sm:text-6xl">{t('portfolio.title')}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{t('portfolio.description')}</p>
        </div>
      </section>
      <section className="section-wrap py-24 sm:py-32">
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-gradient-to-br from-white to-indigo-50/60 px-7 py-16 text-center sm:px-14">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#101828] text-white shadow-xl shadow-indigo-900/15"><Layers3 size={27} /></div>
          <div className="mt-8 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-indigo-600"><Sparkles size={14} /> SARVAM DIGITALS</div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">{t('portfolio.coming')}</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">{t('portfolio.comingText')}</p>
          <div className="mt-9 border-t border-slate-200 pt-8">
            <p className="font-semibold text-[#101828]">{t('portfolio.cta')}</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#101828] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-600">{t('portfolio.ctaButton')} <ArrowUpRight size={16} /></Link>
          </div>
        </motion.div>
      </section>
    </PageTransition>
  )
}