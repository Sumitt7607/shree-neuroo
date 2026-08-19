import * as React from "react";
import { Reveal } from "./Reveal";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

import patientAnjali from "@/assets/patient-anjali.png";
import patientRajesh from "@/assets/patient-rajesh.png";
import patientPriya from "@/assets/patient-priya.png";
import patientSuresh from "@/assets/patient-suresh.png";
import patientSunita from "@/assets/patient-sunita.png";
import patientAmitabh from "@/assets/patient-amitabh.png";

const testimonials = [
  {
    name: "Anjali Sharma",
    location: "Cuttack, Odisha",
    condition: "Migraine Relief",
    detail: "Treated by Dr. Pitamber Beharia",
    rating: 5,
    avatar: patientAnjali,
    text: "I suffered from debilitating migraines for over 4 years. Dr. Pitamber Beharia diagnosed the root cause and created a personalized treatment plan. I am now completely pain-free!",
  },
  {
    name: "Rajesh Das",
    location: "Bhubaneswar",
    condition: "Stroke Care & Rehab",
    detail: "Underwent 3-Month Rehab",
    rating: 5,
    avatar: patientRajesh,
    text: "After my stroke, my right hand was paralyzed. The dedicated neuro-rehabilitation team at Shree Neuro Clinic helped me regain full mobility. Truly life-saving care!",
  },
  {
    name: "Priya Mohanty",
    location: "Cuttack, Odisha",
    condition: "Vertigo & Balance",
    detail: "Vestibular Rehabilitation",
    rating: 5,
    avatar: patientPriya,
    text: "Severe dizziness made it impossible for me to walk or work. The specialized maneuvers and balance exercises cured my vertigo within two sessions. Extremely grateful!",
  },
  {
    name: "Suresh Patnaik",
    location: "Rourkela",
    condition: "Parkinson's Care",
    detail: "Long-term Management",
    rating: 5,
    avatar: patientSuresh,
    text: "Dr. Beharia's empathetic approach and precise medication adjustments helped control my tremors significantly. The staff treats every patient with immense warmth.",
  },
  {
    name: "Sunita Mishra",
    location: "Puri",
    condition: "Seizure Control",
    detail: "Pediatric & Family Care",
    rating: 5,
    avatar: patientSunita,
    text: "My daughter was experiencing frequent seizures. After thorough EEG testing and proper medication, she has been seizure-free for over a year. Thank you Shree Neuro Clinic!",
  },
  {
    name: "Amitabh Roy",
    location: "Balasore",
    condition: "Spine & Nerve Care",
    detail: "Non-Surgical Therapy",
    rating: 5,
    avatar: patientAmitabh,
    text: "The severe nerve pain radiating down my leg was unbearable. The non-surgical therapy and guidance restored my walking ability completely.",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [itemsPerPage, setItemsPerPage] = React.useState(3);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const currentItems = testimonials.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section id="testimonials" className="py-16 md:py-24 px-4 sm:px-6 bg-[#f8fafc] border-t border-slate-200/60">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold text-blue-600 mb-2 block">
              Patient Stories & Recovery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1b2533] tracking-tight mb-4">
              What Our Patients Say
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Real experiences from patients treated at Shree Neuro Clinic under the expert care of Dr. Pitamber Beharia.
            </p>
          </Reveal>
        </div>

        {/* Clean, Non-Overlapping Testimonial Grid Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentItems.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Condition Pill + Rating */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        {item.condition}
                      </span>
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>

                    {/* Quote Text */}
                    <div className="relative mb-6">
                      <Quote className="w-8 h-8 text-slate-200 absolute -top-3 -left-2 -z-0 rotate-180" />
                      <p className="text-slate-700 text-sm leading-relaxed relative z-10 font-normal italic">
                        "{item.text}"
                      </p>
                    </div>
                  </div>

                  {/* Patient Profile Footer */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-[#1b2533] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-slate-500 truncate">
                        {item.location} • <span className="text-blue-600 font-medium">{item.detail}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Carousel Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-10">
            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-[#1b2533] flex items-center justify-center transition shadow-xs active:scale-95 cursor-pointer"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots Indicator */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, pageIdx) => (
                <button
                  key={pageIdx}
                  onClick={() => setCurrentIndex(pageIdx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === pageIdx
                      ? "w-8 bg-[#1b2533]"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to page ${pageIdx + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-[#1b2533] flex items-center justify-center transition shadow-xs active:scale-95 cursor-pointer"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
