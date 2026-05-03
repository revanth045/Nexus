import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote: "The precision and attention to detail delivered was nothing short of aerospace-grade. A truly exceptional technical partner.",
    author: "Sarah Jenkins",
    role: "CTO, Horizon Tech",
  },
  {
    quote: "Transformed our entire digital presence. The new application doesn't just work flawlessly—it commands respect.",
    author: "David Chen",
    role: "Founder, Velocity Dynamics",
  },
  {
    quote: "Unparalleled technical execution combined with an incredible eye for cinematic design. The best freelance experience we've had.",
    author: "Elena Rostova",
    role: "Director of Product, Nexus Systems",
  },
  {
    quote: "Their ability to translate complex data into intuitive, beautiful interfaces is unmatched in the industry.",
    author: "Marcus Vance",
    role: "Lead Architect, Quantum Logic",
  },
  {
    quote: "Delivered ahead of schedule with quality that exceeded every benchmark we set. An absolute pleasure to work with.",
    author: "Priya Nair",
    role: "VP Engineering, Stellarwave",
  },
];

const INTERVAL = 3500;

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const len = testimonials.length;

  // Auto-advance: every time `current` or `paused` changes, schedule the next tick
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setCurrent((c) => (c + 1) % len);
    }, INTERVAL);
    return () => clearTimeout(timer);
  }, [current, paused, len]);

  const goTo = (i: number) => setCurrent((i + len) % len);
  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  const getVisible = () => [
    (current - 1 + len) % len,
    current,
    (current + 1) % len,
  ];

  return (
    <section
      id="testimonials"
      className="py-32 bg-background border-y border-white/5 relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-3 section-heading-accent">Client Feedback</h2>
            <p className="text-muted-foreground text-sm">Auto-scrolling — hover to pause</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={prev}
              aria-label="Previous"
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-muted-foreground"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-muted-foreground"
            >
              <ChevronRight />
            </button>
          </div>
        </motion.div>

        {/* Desktop: 3-up view */}
        <div className="hidden md:grid grid-cols-3 gap-6 relative z-10">
          {getVisible().map((idx, pos) => {
            const t = testimonials[idx];
            const isCenter = pos === 1;
            return (
              <motion.div
                key={idx}
                layout
                animate={{
                  opacity: isCenter ? 1 : 0.45,
                  scale: isCenter ? 1 : 0.93,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`relative rounded-[32px] p-10 border cursor-pointer transition-colors ${
                  isCenter
                    ? "bg-card border-primary/40 shadow-[0_0_40px_rgba(139,92,246,0.18)]"
                    : "bg-card/50 border-white/5 hover:opacity-70"
                }`}
                onClick={() => !isCenter && goTo(idx)}
              >
                <div className="absolute top-6 right-8 text-[#EC4899]/10 text-9xl font-serif font-black leading-none select-none">"</div>
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} className="fill-accent text-accent" />)}
                </div>
                <p className="text-foreground/90 text-lg relative z-10 mb-8 font-light leading-relaxed min-h-[100px]">
                  "{t.quote}"
                </p>
                <div>
                  <div className="font-bold text-accent text-lg">{t.author}</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">{t.role}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: single animated card */}
        <div className="md:hidden relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-card p-8 rounded-[28px] border border-primary/20 shadow-[0_0_30px_rgba(139,92,246,0.1)]"
            >
              <div className="flex gap-1 mb-5">
                {[1,2,3,4,5].map(s => <Star key={s} size={16} className="fill-accent text-accent" />)}
              </div>
              <p className="text-foreground/90 text-lg mb-6 font-light leading-relaxed">
                "{testimonials[current].quote}"
              </p>
              <div className="font-bold text-accent text-lg">{testimonials[current].author}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">{testimonials[current].role}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-primary" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to ${i + 1}`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="relative h-px bg-white/5 mt-6 max-w-sm mx-auto overflow-hidden rounded-full">
          {!paused && (
            <motion.div
              key={`progress-${current}`}
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: INTERVAL / 1000, ease: "linear" }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
