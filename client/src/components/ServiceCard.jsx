import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-[0_20px_60px_rgba(109,75,190,0.10)]">
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700 transition-colors duration-300 group-hover:bg-violet-600 group-hover:text-white">
            <Icon size={23} strokeWidth={1.8} />
          </div>

          <span className="text-sm font-semibold tracking-widest text-violet-200">
            {service.number}
          </span>
        </div>

        <h3 className="mt-7 text-xl font-bold tracking-tight text-[#17152b]">
          {service.title}
        </h3>

        <p className="mt-3 min-h-[76px] text-sm leading-7 text-gray-500">
          {service.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#f7f5fc] px-3 py-1.5 text-[10px] font-semibold text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          to="/get-quote"
          className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition-all duration-300 group-hover:gap-3"
        >
          Discuss Your Project
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}

export default ServiceCard;