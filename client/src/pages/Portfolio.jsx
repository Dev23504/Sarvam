import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";

import { projects } from "../data/projects";

const categories = [
  "All Projects",
  ...new Set(projects.map((project) => project.category)),
];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <section className="relative overflow-hidden bg-[#fbfaff] py-20 md:py-28">
        <div className="absolute inset-0 soft-grid opacity-60" />
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-violet-200/40 blur-[100px]" />

        <div className="container-width relative">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
              <Sparkles size={14} />
              Our Portfolio
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#17152b] sm:text-5xl md:text-6xl">
              Work that turns
              <span className="gradient-text"> ideas into impact.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
              Explore selected projects and digital experiences that reflect
              our approach to design, technology and problem-solving.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container-width py-20 md:py-28">
        <SectionHeading
          eyebrow="Selected Projects"
          title="A closer look at"
          highlight="what we create."
          description="Every project starts with an idea. Explore some of the digital experiences we've worked on."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "border-violet-600 bg-violet-600 text-white shadow-lg shadow-violet-200"
                  : "border-violet-100 bg-white text-gray-600 hover:border-violet-300 hover:text-violet-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-violet-200 py-16 text-center">
            <p className="text-sm font-semibold text-gray-500">
              No projects found in this category.
            </p>
          </div>
        )}
      </section>

      <section className="container-width pb-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-violet-100 bg-violet-50/70 p-7 text-center sm:flex-row sm:text-left md:p-10">
          <div>
            <h2 className="text-xl font-bold text-[#17152b] md:text-2xl">
              Have a project in mind?
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Let's create something worth showcasing.
            </p>
          </div>

          <Link
            to="/get-quote"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-violet-700"
          >
            Start a Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default Portfolio;