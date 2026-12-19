import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Code2, ShoppingBag, PanelsTopLeft, UserRound, CalendarCheck, ArrowUpRight, Search, PenTool, Rocket, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'

const serviceItems = [
  { key: 'web', icon: Code2, num: '01' },
  { key: 'commerce', icon: ShoppingBag, num: '02' },
  { key: 'apps', icon: PanelsTopLeft, num: '03' },
  { key: 'portfolio', icon: UserRound, num: '04' },
  { key: 'booking', icon: CalendarCheck, num: '05' },
]

export default function Services() {
  const { t } = useTranslation()
  const steps = [
    { icon: Search, title: t('services.step1'), text: t('services.step1Text') },
    { icon: PenTool, title: t('services.step2'), text: t('services.step2Text') },
    { icon: Code2, title: t('services.step3'), text: t('services.step3Text') },
    { icon: Rocket, title: t('services.step4'), text: t('services.step4Text') },
  ]
  return (
    <PageTransition>
      <section className="bg-[#0b1020] py-20 text-white sm:py-28">
        <div className="section-wrap">
          <span className="eyebrow !text-sky-300">{t('services.eyebrow')}</span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-.06em] sm:text-6xl">{t('services.title')}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{t('services.description')}</p>
          <div className="mt-10 h-px w-full bg-white/10" />
          <div className="mt-5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[.2em] text-slate-500"><span>SARVAM DIGITALS</span><span>01 — 05</span></div>
        </div>
      </section>

      <section className="section-wrap py-20 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2">
          {serviceItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article key={item.key} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .06 }} className={`group rounded-3xl border border-slate-200 p-7 transition hover:border-indigo-200 hover:bg-indigo-50/30 sm:p-9 ${index === 0 ? 'md:col-span-2 md:flex md:items-center md:justify-between md:gap-10' : ''}`}>
                <div className="max-w-2xl">
                  <div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><Icon size={22} /></span><span className="text-xs font-extrabold tracking-[.2em] text-slate-300">{item.num}</span></div>
                  <h2 className="mt-7 font-display text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl">{t(`services.${item.key}`)}</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">{t(`services.${item.key}Desc`)}</p>
                </div>
                <Link to="/contact" className="mt-7 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition group-hover:border-[#101828] group-hover:bg-[#101828] group-hover:text-white md:mt-0" aria-label="Enquire about this service"><ArrowUpRight size={19} /></Link>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#f7f8fc] py-20 sm:py-28">
        <div className="section-wrap">
          <SectionHeading eyebrow={t('services.processEyebrow')} title={t('services.processTitle')} />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return <motion.div key={step.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} className="relative">
                <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-indigo-600 shadow-sm"><Icon size={21} /></span><span className="font-display text-4xl font-extrabold text-slate-200">0{index + 1}</span></div>
                <h3 className="mt-6 font-display text-xl font-bold text-[#101828]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{step.text}</p>
              </motion.div>
            })}
          </div>
        </div>
      </section>

      <section className="section-wrap py-20">
        <div className="flex flex-col justify-between gap-7 rounded-3xl bg-[#101828] p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300"><CheckCircle2 size={15} /> SARVAM DIGITALS</div><h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{t('services.cta')}</h2></div>
          <Link to="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-extrabold text-[#101828] transition hover:bg-sky-100">{t('services.ctaButton')} <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </PageTransition>
  )
}