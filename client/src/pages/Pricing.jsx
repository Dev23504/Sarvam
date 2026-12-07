
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";

const plans = [
  {
    name: "Starter",
    price: "₹4,999",
    desc: "For individuals and small businesses starting online.",
    features: ["Up to 5 Pages", "Responsive Design", "Contact Form", "Basic SEO Setup", "Social Media Links", "Deployment Support"],
  },
  {
    name: "Professional",
    price: "₹9,999",
    desc: "For growing businesses that need a stronger presence.",
    popular: true,
    features: ["Up to 10 Pages", "Custom UI/UX Design", "Responsive Development", "Contact & Inquiry Forms", "SEO-Friendly Structure", "Performance Optimization", "Deployment Support"],
  },
  {
    name: "Advanced",
    price: "Custom",
    desc: "For businesses requiring custom digital platforms.",
    features: ["Custom Web Applications", "Database Integration", "Admin Dashboard", "API Integration", "Advanced Functionality", "Custom Design", "Ongoing Support Options"],
  },
];

export default function Pricing() {
  return (
    <div className="pt-28">
      <section className="section-padding grid-bg text-center">
        <div className="container-width">
          <p className="text-cyan-400 text-xs font-bold tracking-[0.3em]">SIMPLE & TRANSPARENT</p>
          <h1 className="text-5xl sm:text-7xl font-black mt-6">Plans That Fit <span className="gradient-text">Your Goals.</span></h1>
          <p className="text-gray-400 max-w-xl mx-auto mt-6 leading-8">Explore our starting packages and find the right solution for your business.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <SectionTitle eyebrow="OUR PRICING" title={<>Choose Your <span className="gradient-text">Plan</span></>} description="Flexible starting packages for different business needs." />

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={plan.name}
                className={`rounded-3xl p-8 flex flex-col relative ${
                  plan.popular
                    ? "bg-gradient-to-b from-[#25235A] to-[#11182B] border border-purple-400/50 shadow-2xl shadow-purple-500/10"
                    : "glass-card"
                }`}
              >
                {plan.popular && (
                  <span className="absolute top-5 right-5 text-xs bg-cyan-400 text-[#090D1A] px-3 py-1 rounded-full font-bold">
                    Popular
                  </span>
                )}

                <p className="text-cyan-400 font-bold text-sm">{plan.name}</p>
                <h3 className="text-4xl font-black mt-5">{plan.price}</h3>
                <p className="text-xs text-gray-500 mt-2">{plan.price === "Custom" ? "Based on requirements" : "Starting price"}</p>
                <p className="text-gray-400 text-sm leading-7 mt-5 min-h-14">{plan.desc}</p>

                <div className="border-t border-white/10 my-7" />

                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check size={18} className="text-cyan-400 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/get-quote?plan=${encodeURIComponent(plan.name)}`}
                  className={`mt-9 flex justify-center items-center gap-2 py-4 rounded-full font-bold text-sm transition hover:scale-105 ${
                    plan.popular ? "gradient-bg text-white" : "border border-white/15 hover:bg-white/5"
                  }`}
                >
                  Choose Plan <ArrowRight size={17} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-width glass-card rounded-3xl p-9 sm:p-12 text-center">
          <Sparkles className="text-cyan-400 mx-auto" size={35} />
          <h2 className="text-3xl font-black mt-5">Need Something Custom?</h2>
          <p className="text-gray-400 mt-4">Let's discuss your requirements and create a tailored solution.</p>
          <Link to="/get-quote" className="inline-block gradient-bg rounded-full px-7 py-4 mt-7 font-bold">Get Custom Quote</Link>
        </div>
      </section>
    </div>
  );
}
