import { motion } from "framer-motion";
import { ArrowRight, Phone, CheckCircle2, ShieldCheck, Star } from "lucide-react";
import clinicReception from "@/assets/clinic-reception.jpg";
import drPitamber from "@/assets/dr-pitamber.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 sm:pt-40 pb-16 md:pb-24 px-4 sm:px-6 bg-gradient-to-b from-[#e9f3fa] via-[#f4f9fd] to-white overflow-hidden">
      {/* Soft background blue glow blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-blue-400/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] rounded-full bg-[#1b2533]/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* ── LEFT COLUMN: Text Content & CTAs ── */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-800 text-xs sm:text-sm font-medium"
            >
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Advanced Neurological Care in Cuttack, Odisha</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1b2533] tracking-tight leading-[1.05]"
            >
              Healing the mind,{" "}
              <span className="text-blue-600 font-bold">restoring the you.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed"
            >
              Shree Neuro Clinic brings world-class neurological diagnosis, treatment, and neuro-rehabilitation under one calm, connected roof under Dr. Pitamber Beharia.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1b2533] hover:bg-[#111827] text-white font-semibold px-7 py-4 shadow-lg hover:shadow-xl transition-all active:scale-[0.98] text-sm uppercase tracking-wider"
              >
                Book An Appointment
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="tel:+919938541722"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold px-6 py-4 transition text-sm shadow-xs"
              >
                <Phone className="w-4 h-4 text-red-600" />
                EMERGENCY: +91 99385 41722
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#1b2533]">15+</div>
                <div className="text-xs text-slate-500 font-medium">Years Experience</div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#1b2533]">13k+</div>
                <div className="text-xs text-slate-500 font-medium">Patients Treated</div>
              </div>

              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-blue-600 flex items-center gap-1">
                  4.9 <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs text-slate-500 font-medium">Patient Rating</div>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: Doctor Consultation Image & Floating Badges ── */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white"
            >
              {/* Doctor Consultation Image with subtle blue overlay */}
              <div className="relative aspect-[4/3] sm:aspect-[14/11] overflow-hidden">
                <img
                  src={clinicReception}
                  alt="Clinic reception and patient care at Shree Neuro Clinic"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                {/* Soft subtle blue gradient overlay for rich contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b2533]/60 via-transparent to-blue-900/10" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs font-medium uppercase tracking-wider text-blue-200 mb-0.5">
                    Shree Neuro Clinic
                  </div>
                  <div className="text-base font-bold drop-shadow-sm">
                    Personalized Neurological Consultation
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge 1: Doctor Info (Top Left) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -top-5 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/90 shadow-xl flex items-center gap-3 max-w-xs z-20"
            >
              <img
                src={drPitamber}
                alt="Dr. Pitamber Beharia"
                className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-xs font-bold text-[#1b2533]">
                  <span>Dr. Pitamber Beharia</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 fill-blue-50" />
                </div>
                <div className="text-[11px] text-slate-500 truncate">Senior Neurologist (DM)</div>
              </div>
            </motion.div>

            {/* Floating Badge 2: Emergency & EEG (Bottom Right) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-5 -right-2 sm:-right-6 bg-[#1b2533] text-white rounded-2xl p-3.5 border border-slate-700 shadow-xl flex items-center gap-3 z-20"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold">Same-Day Reports</div>
                <div className="text-[10px] text-slate-300">EEG, EMG & Diagnostics</div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
