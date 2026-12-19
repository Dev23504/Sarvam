import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, MessageCircleMore } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function Pricing() {
  const { t } = useTranslation()
  const items = [t('pricing.item1'), t('pricing.item2'), t('pricing.item3')]
  return (
    <PageTransition>
      <section className="bg-[#0b1020] py-20 text-white sm:py-28">
        <div className="section-wrap">
          <span className="eyebrow !text-sky-300">{t('pricing.eyebrow')}</span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-.06em] sm:text-6xl">{t('pricing.title')}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{t('pricing.description')}</p>
        </div>
      </section>
      <section className="section-wrap py-20 sm:py-28">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-[30px] border border-slate-200 bg-white soft-shadow">
          <div className="bg-gradient-to-br from-indigo-50 to-sky-50 p-8 sm:p-12">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#101828] text-white"><MessageCircleMore size={25} /></div>
            <h2 className="mt-7 font-display text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">{t('pricing.cardTitle')}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-600">{t('pricing.cardText')}</p>
          </div>
          <div className="p-8 sm:p-12">
            <ul className="space-y-5">
              {items.map((item) => <li key={item} className="flex items-start gap-3 text-sm font-semibold text-slate-700"><span className="mt-[-2px] grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Check size={14} /></span>{item}</li>)}
            </ul>
            <Link to="/contact" className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#101828] px-7 py-4 text-sm font-extrabold text-white transition hover:bg-indigo-600 sm:w-auto">{t('pricing.button')} <ArrowUpRight size={17} /></Link>
            <p className="mt-5 text-xs leading-6 text-slate-400">{t('pricing.note')}</p>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}