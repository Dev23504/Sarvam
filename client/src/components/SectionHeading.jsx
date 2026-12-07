export default function SectionHeading({ eyebrow, title, description, light = false, centered = false }) {
  return (
    <div className={`${centered ? 'text-center mx-auto' : ''} max-w-2xl`}>
      <span className={`eyebrow ${light ? '!text-blue-300' : ''}`}>{eyebrow}</span>
      <h2 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.045em] leading-[1.12] mt-5 ${light ? 'text-white' : 'text-[#101828]'}`}>
        {title}
      </h2>
      {description && <p className={`mt-5 text-base sm:text-lg leading-8 ${light ? 'text-slate-300' : 'text-slate-500'}`}>{description}</p>}
    </div>
  )
}