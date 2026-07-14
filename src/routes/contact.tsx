import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { Reveal } from "@/components/site/Reveal";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, Send, CheckCircle2, Calendar, User, Stethoscope } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact Us | Shree Neuro Clinic — Book Your Appointment" },
      {
        name: "description",
        content:
          "Contact Shree Neuro Clinic to book a neurology consultation. Call, email, or fill our form. Most appointments confirmed within 24 hours.",
      },
    ],
  }),
});

const conditions = [
  "Migraine & Headaches",
  "Epilepsy & Seizures",
  "Stroke",
  "Parkinson's Disease",
  "Alzheimer's & Dementia",
  "Vertigo",
  "Other",
];

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    condition: "",
    date: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: "Address",
      value:
        "1st Floor, Ananda Varsha, above DCB Bank, Ice Factory Road, College Square, Cuttack, Odisha 753003",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Mon–Sat · 9:00 AM – 8:00 PM · Emergencies 24/7",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 99385 41722",
      href: "tel:+919938541722",
    },
    {
      icon: Mail,
      label: "Email",
      value: "neurologyclinic2222@gmail.com",
      href: "mailto:neurologyclinic2222@gmail.com",
    },
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SmoothScroll />
      <Nav />

      {/* Hero */}
      <section className="pt-44 md:pt-48 pb-10 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/6 blur-3xl -z-10" />
        <div className="container mx-auto max-w-6xl">
          <Breadcrumbs crumbs={[{ label: "Contact", href: "/contact" }]} />
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-primary/90 mt-6 mb-4">
              — Get in touch
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.9] max-w-3xl">
              Book your <span className="italic text-gradient">appointment.</span>
            </h1>
            <p className="mt-5 text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed">
              Fill in the form below and our team will confirm your appointment within 24 hours.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main section — form left, map+info right */}
      <section className="pb-16 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-[1.3fr_1fr] gap-8 items-start">

          {/* ── Booking Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white border border-border/60 rounded-3xl p-8 md:p-10 shadow-xl"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
                <div className="w-20 h-20 rounded-full bg-gradient-primary grid place-items-center shadow-glow">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h2 className="font-display text-3xl md:text-4xl">Appointment requested!</h2>
                <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
                  Thank you for reaching out. Our team will confirm your appointment within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", phone: "", email: "", condition: "", date: "", message: "" });
                  }}
                  className="mt-2 text-sm font-medium text-primary hover:underline"
                >
                  Book another appointment →
                </button>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <h2 className="font-display text-3xl md:text-4xl text-foreground mb-1.5">
                    Book a consultation
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    Fill in your details and we will get back to you shortly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full bg-muted/40 border border-border rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition placeholder:text-muted-foreground/50"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2"
                      >
                        Phone *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-muted/40 border border-border rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition placeholder:text-muted-foreground/50"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-muted/40 border border-border rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>

                  {/* Condition + Preferred Date */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="condition"
                        className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2"
                      >
                        Condition / Concern
                      </label>
                      <div className="relative">
                        <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50 pointer-events-none" />
                        <select
                          id="condition"
                          name="condition"
                          value={form.condition}
                          onChange={handleChange}
                          className="w-full bg-muted/40 border border-border rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition appearance-none text-foreground"
                        >
                          <option value="">Select condition</option>
                          {conditions.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2"
                      >
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50 pointer-events-none" />
                        <input
                          id="date"
                          name="date"
                          type="date"
                          value={form.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full bg-muted/40 border border-border rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2"
                    >
                      Message / Symptoms
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Please describe your symptoms or reason for visit..."
                      className="w-full bg-muted/40 border border-border rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition placeholder:text-muted-foreground/50 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-white font-semibold py-4 rounded-2xl hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-60 text-sm"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-muted-foreground text-center">
                    We respect your privacy. Your information is never shared.
                  </p>
                </form>
              </>
            )}
          </motion.div>

          {/* ── Right: Map + Info ── */}
          <div className="space-y-5">
            {/* Map — Cuttack correct location */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl overflow-hidden aspect-[4/3] relative glass shadow-md"
            >
              <iframe
                title="Shree Neuro Clinic Location"
                src="https://maps.google.com/maps?q=20.466952626497427,85.89679305158471&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, position: "absolute", inset: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>

            {/* Contact info cards */}
            <div className="space-y-3">
              {contactInfo.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="glass rounded-2xl p-4 flex gap-4 items-start"
                >
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                    <c.icon className="w-4 h-4 text-white" />
                  </span>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
                      {c.label}
                    </div>
                    {c.href ? (
                      <a href={c.href} className="font-medium text-sm hover:text-primary transition">
                        {c.value}
                      </a>
                    ) : (
                      <div className="font-medium text-sm leading-snug">{c.value}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=20.466952626497427,85.89679305158471"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-2xl bg-gradient-primary text-white font-semibold px-6 py-3.5 shadow-glow hover:opacity-90 transition text-sm"
            >
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
