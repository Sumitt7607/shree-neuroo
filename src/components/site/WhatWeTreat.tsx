import { Reveal } from "./Reveal";
import { Link } from "@tanstack/react-router";
import {
  Brain,
  Zap,
  Activity,
  HeartPulse,
  Stethoscope,
  Sparkles,
  Compass,
  Moon,
  Flame,
  ShieldAlert,
  ArrowUpRight,
  Footprints,
  Dumbbell,
} from "lucide-react";

const conditions = [
  {
    title: "Migraine & Headaches",
    desc: "Chronic headaches & migraine relief",
    icon: Zap,
    slug: "migraine-headaches",
  },
  {
    title: "Epilepsy & Seizures",
    desc: "EEG diagnostics & seizure care",
    icon: Activity,
    slug: "epilepsy-seizures",
  },
  {
    title: "Stroke Response & Rehab",
    desc: "Emergency stroke & recovery",
    icon: HeartPulse,
    slug: "stroke",
  },
  {
    title: "Parkinson's Disease",
    desc: "Movement & tremor management",
    icon: Stethoscope,
    slug: "parkinsons-disease",
  },
  {
    title: "Alzheimer's & Dementia",
    desc: "Memory care & cognitive therapy",
    icon: Sparkles,
    slug: "alzheimers-dementia",
  },
  {
    title: "Vertigo & Balance",
    desc: "Dizziness & vestibular therapy",
    icon: Compass,
    slug: "vertigo",
  },
  {
    title: "Neuropathy & Nerve Pain",
    desc: "Nerve damage & pain relief",
    icon: Flame,
    slug: "neuropathy",
  },
  {
    title: "Sleep Disorders",
    desc: "Insomnia & sleep analysis",
    icon: Moon,
    slug: "sleep-disorders",
  },
  {
    title: "Multiple Sclerosis",
    desc: "Autoimmune neuro care",
    icon: ShieldAlert,
    slug: "multiple-sclerosis",
  },
  {
    title: "Spine & Disc Care",
    desc: "Sciatica & nerve compression",
    icon: Brain,
    slug: "spine-disorders",
  },
  {
    title: "Movement Disorders",
    desc: "Dystonia, tremors & ataxia",
    icon: Footprints,
    slug: "movement-disorders",
  },
  {
    title: "Neuro-Rehabilitation",
    desc: "Physiotherapy & mobility care",
    icon: Dumbbell,
    slug: "neuro-rehab",
  },
];

export function WhatWeTreat() {
  return (
    <section id="treat" className="relative py-12 md:py-16 bg-white border-t border-slate-200/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold text-blue-600 mb-1 block">
              Specialized Care Areas
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#1b2533] tracking-tight">
              What We Treat
            </h2>
          </Reveal>
          <Reveal>
            <p className="text-slate-500 text-xs sm:text-sm max-w-md">
              Dr. Pitamber Beharia provides expert evaluation and targeted treatment plans.
            </p>
          </Reveal>
        </div>

        {/* Compact Grid Layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {conditions.map((item, idx) => {
            const Icon = item.icon;
            const hasDedicatedPage = [
              "migraine-headaches",
              "epilepsy-seizures",
              "stroke",
              "parkinsons-disease",
              "alzheimers-dementia",
              "vertigo",
            ].includes(item.slug);

            const cardContent = (
              <div className="bg-[#f8fafc] hover:bg-white rounded-xl p-3.5 border border-slate-200/80 hover:border-blue-500/40 hover:shadow-sm transition-all duration-200 flex flex-col justify-between h-full group">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-slate-300 group-hover:text-blue-600 transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3 className="font-bold text-xs sm:text-sm text-[#1b2533] group-hover:text-blue-600 transition-colors leading-snug mb-1">
                    {item.title}
                  </h3>

                  <p className="text-[11px] text-slate-500 leading-tight line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            );

            return hasDedicatedPage ? (
              <Link key={idx} to="/treatments/$slug" params={{ slug: item.slug }} className="block h-full">
                {cardContent}
              </Link>
            ) : (
              <Link key={idx} to="/treatments" className="block h-full">
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
