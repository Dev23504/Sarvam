import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2, ShoppingBag, PanelsTopLeft, CalendarCheck, BriefcaseBusiness, Check, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } },
}

export default function Home() {
  const { t } = useTranslation()
  const services = [
    { icon: Code2, title: t('home.web'), description: t('home.webDesc') },
    { icon: ShoppingBag, title: t('home.commerce'), description: t('home.commerceDesc') },
    { icon: PanelsTopLeft, title: t('home.apps'), description: t('home.appsDesc') },
    { icon: CalendarCheck, title: t('home.booking'), description: t('home.bookingDesc') },
  ]
  const points = [t('home.point1'), t('home.point2'), t('home.point3'), t('home.point4')]

  return (
    <PageTransition>
      <section className="relative isolate overflow-hidden bg-[#0b1020] text-white">
        <div className="grid-pattern absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-600/25 blur-[120px]" />
        <div className="absolute -right-20 top-0 h-[480px] w-[480px] rounded-full bg-sky-500/15 blur-[130px]" />
        <div className="section-wrap relative grid min-h-[660px] items-center gap-14 py-24 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <motion.div initial="hidden" animate="visible" variants={rise}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.05] px-4 py-2 text-[10px] font-bold uppercase tracking-[.17em] text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_12px_#7dd3fc]" />
              {t('home.eyebrow')}
            </div>
            <h1 className="font-display text-[clamp(3.2rem,7vw,6.4rem)] font-extrabold leading-[.99] tracking-[-.075em]">
              {t('home.line1')}<br />
              <span className="gradient-text">{t('home.line2')}</span><br />
              {t('home.line3')}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">{t('home.description')}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#101828] transition hover:-translate-y-1 hover:bg-sky-100">
                {t('home.primary')} <ArrowUpRight size={17} />
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/5">
                {t('home.secondary')}
              </Link>
            </div>
            <a href="#intro" className="mt-14 inline-flex items-center gap-3 text-xs font-semibold text-slate-400 transition hover:text-white">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20"><ArrowDown size={14} /></span>
              {t('home.scroll')}
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }} className="relative mx-auto w-full max-w-[510px]">
            <div className="absolute inset-8 rounded-full bg-indigo-500/20 blur-[80px]" />
            <div className="glass soft-shadow relative rounded-[30px] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold tracking-[.2em] text-slate-400">SARVAM / DIGITAL STUDIO</p>
                  <p className="mt-2 font-display text-xl font-bold">Ideas into impact.</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-[#101828]"><Sparkles size={21} /></div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { icon: Code2, title: 'Web design', sub: 'Clear digital presence', tint: 'text-sky-300' },
                  { icon: PanelsTopLeft, title: 'Development', sub: 'Built for your goals', tint: 'text-violet-300' },
                  { icon: ShoppingBag, title: 'E-commerce', sub: 'Digital storefronts', tint: 'text-cyan-300' },
                  { icon: BriefcaseBusiness, title: 'Business tools', sub: 'Smarter workflows', tint: 'text-pink-300' },
                ].map((item, i) => {
                  const Icon = item.icon
                  return <motion.div key={item.title} whileHover={{ y: -4 }} className="rounded-2xl border border-white/10 bg-white/[.055] p-4 sm:p-5">
                    <Icon size={23} className={item.tint} />
                    <p className="mt-6 text-sm font-bold">{item.title}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{item.sub}</p>
                  </motion.div>
                })}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-indigo-300/20 bg-indigo-400/10 px-5 py-4">
                <div><p className="text-xs font-bold text-indigo-200">THOUGHTFUL BY DESIGN</p><p className="mt-1 text-[11px] text-slate-400">Technology. Creativity. Purpose.</p></div>
                <ArrowUpRight className="text-indigo-200" size={20} />
              </div>
            </div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-3 top-12 hidden rounded-2xl border border-white/15 bg-[#18213a] p-4 shadow-2xl sm:block">
              <div className="flex items-center gap-2 text-xs font-bold"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Built with care</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="intro" className="section-wrap grid gap-10 py-24 lg:grid-cols-[.8fr_1.2fr] lg:py-32">
        <div><span className="eyebrow">{t('home.introLabel')}</span></div>
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-[-.05em] text-[#101828] sm:text-5xl">{t('home.introTitle')}</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">{t('home.introText')}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[t('home.stat1'), t('home.stat2'), t('home.stat3')].map((item) => <span key={item} className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600">{item}</span>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fc] py-24 sm:py-28">
        <div className="section-wrap">
          <SectionHeading eyebrow={t('home.servicesEyebrow')} title={t('home.servicesTitle')} description={t('home.servicesText')} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => <ServiceCard key={service.title} number={`0${index + 1}`} {...service} linkLabel={t('home.learn')} />)}
          </div>
          <div className="mt-9"><Link to="/services" className="inline-flex items-center gap-2 text-sm font-extrabold text-indigo-600 hover:gap-3">{t('home.secondary')} <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section-wrap grid gap-14 py-24 sm:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">{t('home.whyEyebrow')}</span>
          <h2 className="mt-5 max-w-lg font-display text-4xl font-bold leading-[1.1] tracking-[-.055em] text-[#101828] sm:text-5xl">{t('home.whyTitle')}</h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">{t('home.whyText')}</p>
        </div>
        <div className="rounded-[28px] bg-[#101828] p-7 text-white sm:p-10">
          <div className="mb-8 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.18em] text-slate-400">The SARVAM approach</span><Sparkles className="text-sky-300" /></div>
          <div className="space-y-6">
            {points.map((point, i) => <div key={point} className="flex items-center gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-400/15 text-indigo-200"><Check size={17} /></span><span className="text-sm font-semibold sm:text-base">{point}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section-wrap pb-24 sm:pb-28">
        <div className="relative overflow-hidden rounded-[30px] bg-[#111b35] px-7 py-14 text-center text-white sm:px-14 sm:py-20">
          <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-indigo-500/25 blur-[80px]" />
          <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-sky-400/20 blur-[90px]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow !text-sky-300">{t('home.ctaEyebrow')}</span>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-[-.055em] sm:text-5xl">{t('home.ctaTitle')}</h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">{t('home.ctaText')}</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#101828] transition hover:-translate-y-1 hover:bg-sky-100">{t('home.ctaButton')} <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}