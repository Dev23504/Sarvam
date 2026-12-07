
import { motion } from "framer-motion";

export default function SectionTitle({
  eyebrow = "SARVAM DIGITALS",
  title,
  highlight,
  description,
  center = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${
        center ? "text-center mx-auto" : "text-left"
      } max-w-3xl`}
    >
      <span className="inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-orange-500 mb-5">
        {eyebrow}
      </span>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
        {title}{" "}
        {highlight && (
          <span className="text-orange-500">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}
