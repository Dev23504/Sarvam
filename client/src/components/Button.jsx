
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Button({
  children = "Get Started",
  to = "/get-quote",
  className = "",
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full gradient-bg text-white font-semibold text-sm hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 ${className}`}
    >
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
