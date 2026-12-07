import { ArrowUpRight } from "lucide-react";

function ProcessCard({ step, index }) {
  return (
    <div className="group relative rounded-2xl border border-violet-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100/70">
      <div className="flex items-center justify-between">
        <span className="text-4xl font-extrabold tracking-tight text-violet-100 transition-colors group-hover:text-violet-300">
          {step.number}
        </span>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-50 text-violet-600 transition-all group-hover:rotate-45 group-hover:bg-violet-600 group-hover:text-white">
          <ArrowUpRight size={19} />
        </div>
      </div>

      <h3 className="mt-8 text-xl font-bold text-[#17152b]">
        {step.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-gray-500">
        {step.description}
      </p>

      <div className="mt-7 h-1 w-12 rounded-full bg-violet-200 transition-all duration-300 group-hover:w-20 group-hover:bg-violet-600" />
    </div>
  );
}

export default ProcessCard;