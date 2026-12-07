import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import CTA from "../components/CTA";

import { services } from "../data/services";

const benefits = [
  {
    icon: MonitorSmartphone,
    title: "Fully Responsive",
    description: "Seamless experiences across mobile, tablet and desktop.",
  },
  {
    icon: Code2,
    title: "Modern Development",
    description: "Built with modern technologies and maintainable code.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description: "Careful testing and attention to detail at every stage.",
  },
  {
    icon: Rocket,
    title: "Growth Ready",
    description: "Digital solutions designed around your evolving needs.",
  },
];

function Services() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#fbfaff] py-20 md:py-28">
        <div className="absolute inset-0 soft-grid opacity-60" />
        <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-violet-200/40 blur-[100px]" />

        <div className="container-width relative">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
              <Sparkles size={14} />
              What We Create
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#17152b] sm:text-5xl md:text-6xl">
              Digital services for
              <span className="gradient-text"> ambitious ideas.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
              From your first business website to a custom web application,
              we create digital solutions that bring your vision to life.
            </p>

            <Link
              to="/get-quote"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="container-width py-20 md:py-28">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything you need to"
          highlight="grow online."
          description="Explore our services and find the right digital solution for your business, brand or next big idea."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-width">
          <SectionHeading
            eyebrow="Why Work With Us"
            title="Built with care,"
            highlight="designed to perform."
            description="We focus on the details that make a digital product useful, reliable and enjoyable to experience."
            centered
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-violet-100 bg-[#fbfaff] p-7 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-violet-100/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#17152b]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-width py-20 md:py-28">
        <div className="grid items-center gap-12 rounded-[28px] bg-[#211842] p-8 text-white md:p-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
              <CheckCircle2 size={15} />
              Your Vision, Our Expertise
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Have something
              <span className="block text-violet-300">different in mind?</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/60">
              Every business has unique requirements. Tell us about your
              idea and we will discuss a solution that fits your goals.
            </p>

            <Link
              to="/get-quote"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-violet-800 transition hover:-translate-y-1 hover:bg-violet-50"
            >
              Let's Discuss
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-6 sm:p-8">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

            <div className="relative space-y-5">
              {[
                "Understand your requirements",
                "Plan the right solution",
                "Design and develop",
                "Test and launch",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs font-bold text-violet-300">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-semibold text-white/85">
                    {item}
                  </p>
                  <CheckCircle2
                    size={17}
                    className="ml-auto shrink-0 text-violet-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default Services;