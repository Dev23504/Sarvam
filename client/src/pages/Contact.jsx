import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Instagram,
  MapPin,
  Send,
  Sparkles,
  Clock,
} from "lucide-react";

import { contactDetails } from "../data/contact";

const contactMethods = [
  {
    title: "Email Us",
    detail: contactDetails.email,
    description: "For project enquiries and collaborations.",
    icon: Mail,
    link: `mailto:${contactDetails.email}`,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "WhatsApp",
    detail: contactDetails.phone,
    description: "Let's discuss your project directly.",
    icon: MessageCircle,
    link: contactDetails.whatsapp,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Instagram",
    detail: "@sarvam_digitals1",
    description: "Follow our digital journey.",
    icon: Instagram,
    link: contactDetails.instagram,
    color: "bg-pink-100 text-pink-700",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello SARVAM Digitals!

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}`;

    window.open(
      `${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[#fbfaff] py-20 md:py-28">
        <div className="absolute inset-0 soft-grid opacity-60" />
        <div className="absolute -right-32 -top-20 h-96 w-96 rounded-full bg-violet-200/40 blur-[110px]" />

        <div className="container-width relative">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
              <Sparkles size={14} />
              Get In Touch
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#17152b] sm:text-5xl md:text-6xl">
              Let's start a
              <span className="gradient-text"> conversation.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
              Have an idea, a business or a project in mind? Tell us what
              you're planning. We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container-width grid gap-12 pb-24 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
            Contact Information
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#17152b] md:text-4xl">
            We'd love to hear
            <span className="gradient-text"> from you.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-8 text-gray-500">
            Whether you need a new website, an online store or a custom
            booking system, we're here to help turn your idea into reality.
          </p>

          <div className="mt-9 space-y-4">
            {contactMethods.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-violet-100 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#17152b]">
                      {item.title}
                    </h3>
                    <p className="mt-1 break-all text-sm font-semibold text-violet-700">
                      {item.detail}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-gray-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-600"
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-violet-50 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-violet-700">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#17152b]">
                Our Location
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {contactDetails.location}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-violet-100 bg-white p-6 shadow-xl shadow-violet-100/40 sm:p-9"
        >
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
              Send an Enquiry
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#17152b] sm:text-3xl">
              Tell us about your project.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Fill in the details below and continue the conversation on
              WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-700">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="What would you like to discuss?"
                className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-700">
                Project Details
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us a little about your idea..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
            >
              Continue on WhatsApp
              <Send
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </button>

            <p className="text-center text-xs text-gray-400">
              Your message will be prepared in WhatsApp. It won't be sent
              automatically.
            </p>
          </form>
        </motion.div>
      </section>

      <section className="container-width pb-20">
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-violet-100 bg-violet-50/70 px-6 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-violet-700">
            <Clock size={22} />
          </div>

          <h3 className="text-xl font-bold text-[#17152b]">
            Let's build something meaningful.
          </h3>

          <p className="max-w-lg text-sm leading-7 text-gray-500">
            Share your requirements with us. We'll connect with you to
            understand your goals and discuss the next steps.
          </p>
        </div>
      </section>
    </>
  );
}

export default Contact;