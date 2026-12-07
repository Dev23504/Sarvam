import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Mail, MapPin, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react'
import PageTransition from '../components/PageTransition'

export default function Contact() {
  const { t, i18n } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', phone: '', project: '', message: '' })
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
    setStatus('')
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t('contact.required'))
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(t('contact.emailError'))
      return
    }
    setStatus(t('contact.success'))
    setForm({ name: '', email: '', phone: '', project: '', message: '' })
  }

  const options = t('contact.projectOptions', { returnObjects: true })

  return (
    <PageTransition>
      <section className="bg-[#0b1020] py-20 text-white sm:py-28">
        <div className="section-wrap">
          <span className="eyebrow !text-sky-300">{t('contact.eyebrow')}</span>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-.06em] sm:text-6xl">{t('contact.title')}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{t('contact.description')}</p>
        </div>
      </section>

      <section className="section-wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <div className="rounded-3xl bg-[#101828] p-7 text-white sm:p-9">
            <span className="text-xs font-bold uppercase tracking-[.18em] text-sky-300">SARVAM DIGITALS</span>
            <h2 className="mt-5 font-display text-2xl font-bold">{t('contact.direct')}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">{t('contact.directText')}</p>
            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-sky-300"><Mail size={19} /></span>
                <div><p className="text-xs text-slate-400">{t('contact.emailLabel')}</p><a href="mailto:hello@sarvamdigitals.com" className="mt-1 block break-all text-sm font-semibold hover:text-sky-300">hello@sarvamdigitals.com</a></div>
              </div>
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-sky-300"><MapPin size={19} /></span>
                <div><p className="text-xs text-slate-400">{t('contact.locationLabel')}</p><p className="mt-1 text-sm font-semibold">{t('contact.location')}</p></div>
              </div>
            </div>
          </div>
          <div className="mt-5 rounded-3xl border border-slate-200 p-7">
            <p className="text-sm font-bold text-[#101828]">A good project starts with a clear brief.</p>
            <p className="mt-2 text-sm leading-7 text-slate-500">Share only the details you're comfortable providing. We'll take it from there.</p>
          </div>
        </div>

        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl border border-slate-200 bg-white p-6 soft-shadow sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t('contact.name')} name="name" value={form.name} onChange={update} placeholder={t('contact.namePlaceholder')} />
            <Field label={t('contact.email')} name="email" type="email" value={form.email} onChange={update} placeholder={t('contact.emailPlaceholder')} />
            <Field label={t('contact.phone')} name="phone" value={form.phone} onChange={update} placeholder={t('contact.phonePlaceholder')} />
            <div>
              <label htmlFor="project" className="mb-2 block text-xs font-bold text-slate-700">{t('contact.project')}</label>
              <select id="project" name="project" value={form.project} onChange={update} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50">
                <option value="">{t('contact.projectPlaceholder')}</option>
                {options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-xs font-bold text-slate-700">{t('contact.message')}</label>
              <textarea id="message" name="message" rows="5" value={form.message} onChange={update} placeholder={t('contact.messagePlaceholder')} className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50" />
            </div>
          </div>
          {error && <p role="alert" className="mt-4 text-sm font-semibold text-rose-600">{error}</p>}
          {status && <p role="status" className="mt-4 flex items-start gap-2 text-sm leading-6 text-emerald-700"><CheckCircle2 size={18} className="mt-1 shrink-0" />{status}</p>}
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#101828] px-7 py-4 text-sm font-extrabold text-white transition hover:bg-indigo-600 sm:w-auto">
            {t('contact.send')} <Send size={16} />
          </button>
          <p className="mt-4 text-xs leading-5 text-slate-400">This is a frontend demo form. Connect an email service or backend before publishing to receive enquiries.</p>
        </motion.form>
      </section>
    </PageTransition>
  )
}

function Field({ label, name, value, onChange, placeholder, type = 'text' }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-bold text-slate-700">{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50" />
    </div>
  )
}