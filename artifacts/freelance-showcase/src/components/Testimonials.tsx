import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote: "The precision and attention to detail delivered was nothing short of aerospace-grade. A truly exceptional technical partner.",
    author: "Sarah Jenkins",
    role: "CTO, Horizon Tech"
  },
  {
    quote: "Transformed our entire digital presence. The new application doesn't just work flawlessly—it commands respect.",
    author: "David Chen",
    role: "Founder, Velocity Dynamics"
  },
  {
    quote: "Unparalleled technical execution combined with an incredible eye for cinematic design. The best freelance experience we've had.",
    author: "Elena Rostova",
    role: "Director of Product, Nexus Systems"
  },
  {
    quote: "Their ability to translate complex data into intuitive, beautiful interfaces is unmatched in the industry.",
    author: "Marcus Vance",
    role: "Lead Architect, Quantum Logic"
  }
];

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" className="py-32 bg-background border-y border-white/5 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 flex justify-between items-end"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 section-heading-accent">Client Feedback</h2>
          </div>
          
          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-muted-foreground"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-muted-foreground"
            >
              <ChevronRight />
            </button>
          </div>
        </motion.div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-8 pb-10 snap-x snap-mandatory hide-scrollbar relative z-10"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[100%] md:min-w-[calc(50%-16px)] lg:min-w-[calc(33.333%-22px)] bg-card p-10 rounded-[32px] border border-white/5 relative snap-start shrink-0 hover:bg-card/80 transition-colors"
            >
              <div className="absolute top-6 right-8 text-[#EC4899]/10 text-9xl font-serif font-black leading-none">
                "
              </div>
              
              <div className="flex gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-foreground/90 text-lg relative z-10 mb-10 font-light leading-relaxed min-h-[120px]">
                {t.quote}
              </p>
              
              <div className="mt-auto">
                <div className="font-bold text-accent text-lg">{t.author}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
