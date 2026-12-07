import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Globe2,
  Layers3,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import ProcessCard from "../components/ProcessCard";
import CTA from "../components/CTA";

import { services } from "../data/services";
import { projects } from "../data/projects";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals and requirements before starting the project.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "We create a thoughtful design and plan the experience around your audience.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We bring the design to life with responsive and modern web technologies.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test, refine and launch your website so your business is ready to grow.",
  },
];

const highlights = [
  "Responsive on every screen",
  "Modern and clean design",
  "Built around your requirements",
];

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, rotate: 1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-[570px]"
    >
      <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-violet-200/60 via-fuchsia-100/50 to-indigo-100/60 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white bg-white shadow-[0_30px_100px_rgba(74,47,130,0.17)]">
        <div className="flex h-12 items-center gap-2 border-b border-gray-100 bg-white px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#45c486]" />

          <div className="mx-auto flex h-7 w-[55%] items-center justify-center rounded-md bg-gray-50 text-[9px] font-medium text-gray-400">
            www.yourbusiness.com
          </div>
        </div>

        <div className="grid min-h-[330px] grid-cols-[78px_1fr] sm:min-h-[380px] sm:grid-cols-[100px_1fr]">
          <div className="border-r border-gray-100 bg-[#faf9ff] p-3 sm:p-4">
            <div className="mb-8 flex items-center gap-1.5">
              <div className="h-5 w-5 rounded-md bg-violet-600" />
              <div className="hidden h-2 w-10 rounded bg-gray-300 sm:block" />
            </div>

            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className={`mb-4 flex items-center gap-2 rounded-md p-2 ${
                  item === 1 ? "bg-violet-100" : ""
                }`}
              >
                <div
                  className={`h-2.5 w-2.5 rounded-sm ${
                    item === 1 ? "bg-violet-600" : "bg-gray-300"
                  }`}
                />
                <div className="hidden h-1.5 flex-1 rounded bg-gray-200 sm:block" />
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[8px] font-semibold uppercase tracking-widest text-violet-500 sm:text-[9px]">
                  Creative digital studio
                </p>
                <div className="mt-2 h-3 w-28 rounded bg-gray-800 sm:w-40" />
              </div>

              <div className="h-7 w-16 rounded-md bg-violet-600 sm:w-20" />
            </div>

            <div className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2">
              <div className="flex flex-col justify-center">
                <div className="h-4 w-full rounded bg-gray-800" />
                <div className="mt-2 h-4 w-4/5 rounded bg-violet-500" />
                <div className="mt-4 h-2 w-full rounded bg-gray-200" />
                <div className="mt-2 h-2 w-5/6 rounded bg-gray-200" />
                <div className="mt-5 h-8 w-24 rounded-md bg-violet-600" />
              </div>

              <div className="relative min-h-32 overflow-hidden rounded-xl bg-gradient-to-br from-violet-200 via-purple-100 to-indigo-200 sm:min-h-40">
                <div className="absolute -right-4 -top-5 h-24 w-24 rounded-full border-[12px] border-white/50" />
                <div className="absolute bottom-0 left-5 h-24 w-20 rounded-t-full bg-violet-500/80" />
                <div className="absolute bottom-0 right-5 h-28 w-16 rounded-t-full bg-indigo-500/80" />
                <div className="absolute bottom-0 left-0 h-10 w-full bg-white/30" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-gray-100 p-2 sm:p-3"
                >
                  <div className="h-6 w-6 rounded-md bg-violet-100" />
                  <div className="mt-3 h-2 w-full rounded bg-gray-300" />
                  <div className="mt-2 h-1.5 w-3/4 rounded bg-gray-100" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-5 top-16 hidden items-center gap-3 rounded-xl border border-violet-100 bg-white p-3 shadow-xl sm:flex"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-gray-800">
            Project Ready
          </p>
          <p className="mt-0.5 text-[9px] text-gray-400">
            Built with attention to detail
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-xl border border-violet-100 bg-white px-4 py-3 shadow-xl sm:-right-5"
      >
        <Zap size={17} className="text-violet-600" />
        <span className="text-xs font-bold text-gray-700">
          Made for your business
        </span>
      </motion.div>
    </motion.div>
  );
}

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#fbfaff]">
        <div className="absolute inset-0 soft-grid opacity-70" />
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-violet-200/30 blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-100/50 blur-[100px]" />

        <div className="container-width relative grid items-center gap-16 py-20 md:py-28 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/80 px-4 py-2 shadow-sm">
              <Sparkles size={14} className="text-violet-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700">
                Your Ideas. Our Digital Craft.
              </span>
            </div>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-[#17152b] sm:text-5xl md:text-6xl lg:text-[68px]">
              We build digital
              <span className="gradient-text block">experiences</span>
              that move your
              <span className="block">business forward.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-500 sm:text-base">
              From stunning websites to powerful web applications, we turn
              your ideas into meaningful digital experiences that help your
              brand stand out.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/get-quote"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
              >
                Start a Project
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-violet-100 bg-white px-7 py-4 text-sm font-bold text-[#17152b] transition hover:border-violet-300 hover:bg-violet-50"
              >
                <Play size={15} className="fill-violet-600 text-violet-600" />
                Explore Our Work
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-violet-600" />
                  <span className="text-xs font-medium text-gray-500">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <HeroPreview />
        </div>

        <div className="border-t border-violet-100/70 bg-white/70">
          <div className="container-width grid grid-cols-2 gap-6 py-7 sm:grid-cols-4">
            {[
              { icon: Globe2, label: "Web Experiences" },
              { icon: Code2, label: "Custom Development" },
              { icon: Layers3, label: "Creative Solutions" },
              { icon: Zap, label: "Modern Technology" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-2.5 text-center sm:justify-start"
                >
                  <Icon size={18} className="shrink-0 text-violet-600" />
                  <span className="text-[11px] font-bold text-gray-600 sm:text-xs">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-width py-20 md:py-28">
        <SectionHeading
          eyebrow="What We Do"
          title="Digital solutions for"
          highlight="real growth."
          description="We combine thoughtful design and modern development to create digital solutions that work beautifully for your business."
          linkText="Explore all services"
          linkTo="/services"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-width">
          <SectionHeading
            eyebrow="Selected Work"
            title="Ideas brought"
            highlight="to life."
            description="A look at digital experiences and projects built with creativity, purpose and technology."
            linkText="View all projects"
            linkTo="/portfolio"
          />

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-width py-20 md:py-28">
        <SectionHeading
          eyebrow="How We Work"
          title="From first idea to"
          highlight="final launch."
          description="A clear and collaborative process helps us turn your vision into a digital product you can be proud of."
          centered
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <ProcessCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

export default Home;