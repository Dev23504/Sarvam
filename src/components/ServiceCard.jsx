import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ number, icon: Icon, title, description, linkLabel }) {
  return (
    <motion.article
      whileHover={{ y: -7 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="group rounded-3xl border border-slate-200 bg-white p-6 sm:p-7"
    >
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-[#101828] group-hover:text-white">
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <span className="font-display text-xs font-bold tracking-widest text-slate-300">{number}</span>
      </div>
      <h3 className="mt-8 font-display text-xl font-bold tracking-tight text-[#101828]">{title}</h3>
      <p className="mt-3 min-h-[76px] text-sm leading-7 text-slate-500">{description}</p>
      <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-indigo-600 transition group-hover:gap-3">
        {linkLabel} <ArrowUpRight size={15} />
      </Link>
    </motion.article>
  )
}