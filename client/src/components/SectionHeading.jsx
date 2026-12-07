import { ArrowUpRight } from "lucide-react";

function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  centered = false,
  linkText,
  linkTo,
}) {
  return (
    <div
      className={`mb-12 flex flex-col gap-5 md:mb-14 ${
        centered
          ? "items-center text-center"
          : "items-start text-left md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
              {eyebrow}
            </span>
          </div>
        )}

        <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#17152b] sm:text-4xl md:text-5xl">
          {title}{" "}
          {highlight && <span className="gradient-text">{highlight}</span>}
        </h2>

        {description && (
          <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
            {description}
          </p>
        )}
      </div>

      {linkText && linkTo && (
        <a
          href={linkTo}
          className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-violet-700 transition hover:gap-3"
        >
          {linkText}
          <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  );
}

export default SectionHeading;