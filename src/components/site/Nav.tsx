import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, ChevronDown, MapPin, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import logoImg from "@/assets/logo.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    label: "What We Treat",
    href: "/treatments",
    dropdown: [
      { slug: "migraine-headaches", label: "Migraine & Headaches" },
      { slug: "epilepsy-seizures", label: "Epilepsy & Seizures" },
      { slug: "stroke", label: "Stroke Response" },
      { slug: "parkinsons-disease", label: "Parkinson's Disease" },
      { slug: "alzheimers-dementia", label: "Alzheimer's & Dementia" },
      { slug: "vertigo", label: "Vertigo" },
    ],
  },
  { href: "/facilities", label: "Facilities" },
  { href: "/contact", label: "Contact" },
  { href: "/blogs", label: "Blogs" },
];

export function Nav() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [visible, setVisible] = React.useState(true);
  const lastScrollY = React.useRef(0);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrolled(currentScrollY > 40);

      if (currentScrollY < 10 || isOpen) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // Close dropdown on route change
  React.useEffect(() => {
    setOpenDropdown(null);
    setIsOpen(false);
    setVisible(true);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -160, opacity: 0 }}
      animate={{ y: visible ? 0 : -160, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/92 backdrop-blur-xl border-b border-border/50 shadow-sm"
          : "bg-background/80 backdrop-blur-md border-b border-border/40",
      )}
    >
      {/* Top Utility Strip */}
      <div className="bg-primary text-primary-foreground text-[10px] sm:text-[11px] font-medium border-b border-white/10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between">
          {/* Left Side: Location & Timing */}
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 opacity-90" />
              Cuttack, Odisha
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 opacity-90" />
              Monday - Saturday (09:00 AM - 08:00 PM)
            </span>
          </div>

          {/* Right Side: Social Media Icons */}
          <div className="flex items-center gap-2">
            {[
              { icon: Facebook, href: "https://facebook.com" },
              { icon: Instagram, href: "https://instagram.com" },
              { icon: Linkedin, href: "https://linkedin.com" },
              { icon: Youtube, href: "https://youtube.com" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon className="w-3.5 h-3.5 text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-20 md:h-28 flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <img
            src={logoImg}
            alt="Shree Neuro Clinic"
            className="h-16 md:h-24 w-auto max-w-[240px] md:max-w-[360px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) =>
            l.dropdown ? (
              <div
                key={l.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(l.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={l.href as any}
                  className="flex items-center gap-1 text-xs uppercase tracking-widest font-semibold text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {l.label}
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      openDropdown === l.label && "rotate-180",
                    )}
                  />
                </Link>
                <AnimatePresence>
                  {openDropdown === l.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 pt-3 w-56"
                    >
                      <div className="bg-white/95 backdrop-blur-xl border border-border/60 rounded-2xl shadow-xl p-2">
                        {l.dropdown.map((d) => (
                          <Link
                            key={d.slug}
                            to="/treatments/$slug"
                            params={{ slug: d.slug }}
                            className="block px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                          >
                            {d.label}
                          </Link>
                        ))}
                        <div className="border-t border-border/40 mt-2 pt-2">
                          <Link
                            to="/treatments"
                            className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-primary hover:bg-primary/5 transition-colors"
                          >
                            View all conditions →
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={l.href}
                to={l.href as any}
                className="text-xs uppercase tracking-widest font-semibold text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right: CTA & Mobile Trigger */}
        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-primary/95 transition-all duration-300 shadow-sm shadow-primary/10"
          >
            Book Appointment <span className="ml-1 text-sm font-light">+</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 rounded-full border border-border/80 flex items-center justify-center text-foreground hover:bg-muted transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md"
          >
            <div className="flex flex-col py-4 px-6 gap-1">
              {links.map((l, idx) => (
                <React.Fragment key={l.label}>
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                  >
                    <Link
                      to={l.href as any}
                      className="block py-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                  {l.dropdown && (
                    <div className="pl-4 pb-2 space-y-1">
                      {l.dropdown.map((d) => (
                        <Link
                          key={d.slug}
                          to="/treatments/$slug"
                          params={{ slug: d.slug }}
                          className="block py-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                        >
                          {d.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
              <Link
                to="/contact"
                className="mt-4 flex items-center justify-center gap-1 bg-primary text-primary-foreground py-3.5 rounded-2xl text-sm font-semibold uppercase tracking-wider hover:bg-primary/95 transition-all duration-300"
              >
                Book Appointment +
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
