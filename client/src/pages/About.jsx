import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  HeartHandshake,
  Lightbulb,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";

const values = [
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "We approach every project with fresh ideas and thoughtful solutions.",
  },
  {
    icon: BadgeCheck,
    title: "Quality First",
    description:
      "We focus on clean design, reliable development and attention to detail.",
  },
  {
    icon: HeartHandshake,
    title: "Client Partnership",
    description:
      "We believe in clear communication and building strong client relationships.",
  },
  {
    icon: Zap,
    title: "Continuous Innovation",
    description:
      "We explore modern technologies to create better digital experiences.",
  },
];

function About() {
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
              <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
              About SARVAM Digitals
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#17152b] sm:text-5xl md:text-6xl">
              We believe every
              <span className="gradient-text"> idea deserves</span>
              a digital identity.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
              We are a digital development team focused on creating modern
              websites and web solutions that help businesses build their
              presence and connect with people online.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container-width grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative overflow-hidden rounded-[28px] bg-[#211842] p-8 text-white sm:p-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Compass size={28} className="text-violet-300" />
              </div>

              <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
                Our Approach
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Technology with purpose. Design with meaning.
              </h2>

              <p className="mt-5 text-sm leading-8 text-white/60">
                We bring design and development together to create solutions
                that are not just visually appealing, but useful, accessible
                and aligned with your business goals.
              </p>

              <div className="mt-9 flex items-center gap-3 border-t border-white/15 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/20">
                  <Users size={19} className="text-violet-300" />
                </div>
                <p className="text-sm font-semibold text-white/80">
                  Built around your vision
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="Who We Are"
            title="More than just"
            highlight="web development."
            description="SARVAM Digitals is focused on helping businesses and individuals turn their ideas into practical digital experiences."
          />

          <div className="space-y-5">
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Target size={21} />
              </div>
              <div>
                <h3 className="font-bold text-[#17152b]">Our Mission</h3>
                <p className="mt-2 text-sm leading-7 text-gray-500">
                  To make quality digital solutions accessible and help
                  businesses present themselves confidently online.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Compass size={21} />
              </div>
              <div>
                <h3 className="font-bold text-[#17152b]">Our Vision</h3>
                <p className="mt-2 text-sm leading-7 text-gray-500">
                  To become a trusted digital partner for businesses looking
                  for creative, reliable and future-ready web solutions.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/services"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-violet-700"
          >
            Discover Our Services
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-width">
          <SectionHeading
            eyebrow="What Matters to Us"
            title="The values behind"
            highlight="our work."
            description="The principles that guide how we think, collaborate and build every digital experience."
            centered
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-violet-100 bg-[#fbfaff] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-100/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-[#17152b]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default About;