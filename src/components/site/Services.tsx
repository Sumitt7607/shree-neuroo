import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { Stethoscope, Activity, Pill, HeartPulse } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Expert Consultation",
    desc: "Comprehensive neurological assessment and personalized treatment plans by senior specialists.",
  },
  {
    icon: Activity,
    title: "Advance Diagnostics",
    desc: "In-house EEG, EMG, and precision neuro-imaging with same-day report availability.",
  },
  {
    icon: Pill,
    title: "In-House Pharmacy",
    desc: "Dedicated clinic pharmacy providing authentic neurological medications and instant fulfillment.",
  },
  {
    icon: HeartPulse,
    title: "Long-Term Care",
    desc: "Continuous post-stroke rehabilitation, chronic disease management, and long-term recovery support.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-10 md:py-16 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.3em] text-primary/90 mb-4">— What we offer</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[0.95] max-w-3xl">
            Comprehensive neurology <span className="text-gradient">under one roof.</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl text-sm md:text-base">
            Every diagnostic, therapeutic and rehabilitative service you need — coordinated by one dedicated team.
          </p>
        </Reveal>

        {/* 4 Cards Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 md:mt-16">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group glass rounded-3xl p-6 md:p-7 hover:border-primary/40 transition flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow mb-5 group-hover:scale-110 transition">
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-2.5 text-foreground">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
