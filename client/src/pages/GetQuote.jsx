import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import { contactDetails, servicesList } from "../data/contact";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  projectType: "",
  budget: "",
  timeline: "",
  details: "",
};

function GetQuote() {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello SARVAM Digitals!

I would like to discuss a new project.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service}
Project Type: ${formData.projectType}
Budget Range: ${formData.budget || "Not decided"}
Expected Timeline: ${formData.timeline || "Not decided"}

Project Details:
${formData.details}

Please contact me to discuss the requirements and quotation.`;

    const whatsappUrl = `${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fbfaff] py-16 md:py-24">
      <div className="absolute inset-0 soft-grid opacity-50" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-200/40 blur-[110px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-200/30 blur-[110px]" />

      <div className="container-width relative">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-violet-700"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
              <Sparkles size={14} />
              Start Your Project
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#17152b] sm:text-5xl">
              Let's create
              <span className="gradient-text"> something great.</span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-gray-500 sm:text-base">
              Tell us about your idea, your business and what you want to
              achieve. We'll understand your requirements and discuss the
              right digital solution.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Share your project requirements",
                "Discuss the right solution",
                "Get a project-specific quotation",
                "Plan the next steps together",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                    <CheckCircle2 size={17} />
                  </div>

                  <p className="text-sm font-medium text-gray-600">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-violet-100 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <MessageCircle size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#17152b]">
                    Prefer WhatsApp?
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Talk directly with our team.
                  </p>
                </div>
              </div>

              <a
                href={contactDetails.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-900"
              >
                Chat on WhatsApp
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-violet-100 bg-white p-6 shadow-2xl shadow-violet-100/50 sm:p-9"
          >
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                Project Enquiry Form
              </p>

              <h2 className="mt-3 text-2xl font-extrabold text-[#17152b] sm:text-3xl">
                Tell us what you need.
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Fill in the details below so we can understand your project.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 00000 00000"
                  pattern="[+]?[0-9\s()-]{8,18}"
                  className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  What service do you need? *
                </label>
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-700 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                >
                  <option value="">Select a service</option>
                  {servicesList.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                  <option value="Other / Not Sure">
                    Other / Not Sure
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  Project Type *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {["New Project", "Redesign", "Existing Website", "Other"].map(
                    (type) => (
                      <label
                        key={type}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition ${
                          formData.projectType === type
                            ? "border-violet-500 bg-violet-50 text-violet-700"
                            : "border-gray-200 bg-[#fbfaff] text-gray-600 hover:border-violet-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={type}
                          required
                          checked={formData.projectType === type}
                          onChange={handleChange}
                          className="accent-violet-600"
                        />
                        {type}
                      </label>
                    )
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Approximate Budget
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-700 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  >
                    <option value="">Not decided yet</option>
                    <option value="Under ₹10,000">Under ₹10,000</option>
                    <option value="₹10,000 – ₹25,000">
                      ₹10,000 – ₹25,000
                    </option>
                    <option value="₹25,000 – ₹50,000">
                      ₹25,000 – ₹50,000
                    </option>
                    <option value="₹50,000 – ₹1,00,000">
                      ₹50,000 – ₹1,00,000
                    </option>
                    <option value="Above ₹1,00,000">
                      Above ₹1,00,000
                    </option>
                    <option value="Need guidance">Need guidance</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-700">
                    Expected Timeline
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm text-gray-700 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                  >
                    <option value="">Select timeline</option>
                    <option value="As soon as possible">
                      As soon as possible
                    </option>
                    <option value="Within 2 weeks">Within 2 weeks</option>
                    <option value="Within 1 month">Within 1 month</option>
                    <option value="Within 2-3 months">Within 2-3 months</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-gray-700">
                  Project Description *
                </label>
                <textarea
                  name="details"
                  required
                  rows={5}
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Describe your idea, required features, reference websites or anything else we should know..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#fbfaff] px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
              >
                Submit Project Enquiry
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-xs leading-6 text-gray-400">
                Your details will be added to a WhatsApp message. You can
                review and send it yourself.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default GetQuote;