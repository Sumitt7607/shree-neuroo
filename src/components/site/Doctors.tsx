import { Reveal } from "./Reveal";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import drPitamber from "@/assets/dr-pitamber.jpg";

const stats = [
  { value: "15+", label: "Years experience" },
  { value: "13k+", label: "Total patients" },
];

export function Doctors() {
  return (
    <section id="doctors" className="relative py-10 md:py-16 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.3em] text-primary/90 mb-4">— The team</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[0.95] max-w-3xl">
            Meet our <span className="text-gradient">specialist.</span>
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-16 flex justify-center">
          <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl glass rounded-[2rem] overflow-hidden grid md:grid-cols-[1fr_1.4fr]"
          >
            {/* ── Left: Doctor Photo ── */}
            <div className="relative w-full h-80 md:h-auto overflow-hidden">
              <img
                src={drPitamber}
                alt="Dr. Pitamber Behuria"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>

            {/* ── Right: Content ── */}
            <div className="flex flex-col justify-center p-6 md:p-12">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                senior neurologist
              </p>

              <h3 className="font-display text-2xl md:text-4xl text-foreground mb-4 md:mb-6 leading-tight">
                Dr. Pitamber Behuria
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Dr. Pitamber Behuria is a highly dedicated consultant neurologist with extensive
                experience in diagnosing and treating complex neurological disorders — including
                stroke, epilepsy, headache, and neuromuscular conditions.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 md:mb-8">
                He completed his MD and DM in Neurology from premier institutions and has consistently
                delivered evidence-based, compassionate neurological care. His patient-first philosophy
                and precision diagnostics set the standard at Shree Neuro Clinic.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6 md:mb-8">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="border border-border rounded-2xl px-4 py-3 md:px-5 md:py-4"
                  >
                    <p className="font-display text-2xl md:text-3xl text-foreground mb-1">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/919938541722?text=Hello%20Dr.%20Pitamber%20Behuria,%20I%20would%20like%20to%20learn%20more%20and%20book%20a%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Learn More About Dr. Behuria
                </a>

                <a
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-blue-600 border-b border-slate-300 hover:border-blue-600 pb-0.5 transition"
                >
                  View Full Profile →
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
