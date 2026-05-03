import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RippleButton } from "@/components/ui/ripple-button";

function ScrambleText({ text, delay, className }: { text: string; delay: number; className?: string }) {
  const [display, setDisplay] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let interval: NodeJS.Timeout;

    timeout = setTimeout(() => {
      let iteration = 0;
      const maxIterations = 16; // 800ms / 50ms

      interval = setInterval(() => {
        setDisplay((prev) => {
          return text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < (iteration / maxIterations) * text.length) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");
        });

        if (iteration >= maxIterations) {
          clearInterval(interval);
          setDisplay(text);
        }
        iteration += 1;
      }, 50);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}

export function Hero() {
  const { scrollY } = useScroll();
  const particleY = useTransform(scrollY, [0, 1000], [0, 300]);
  const glow1Y = useTransform(scrollY, [0, 1000], ["-50%", "0%"]);
  const glow2Y = useTransform(scrollY, [0, 1000], ["-50%", "20%"]);

  // Generate random particles
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 2,
    color: Math.random() > 0.5 ? "#8B5CF6" : "#F59E0B",
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5
  }));

  const headline = "Building the future, one line at a time";
  const words = headline.split(" ");
  
  const getDelayForGradientWord = (word: string) => {
    const map: Record<string, number> = {
      "one": 1200,
      "line": 1400,
      "at": 1600,
      "a": 1700,
      "time": 1800
    };
    return map[word];
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-grid-pattern"
    >
      {/* Animated Particles */}
      <motion.div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" style={{ y: particleY }}>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full mix-blend-screen"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear"
            }}
          />
        ))}
      </motion.div>

      {/* Massive radial gradients */}
      <motion.div 
        className="absolute top-1/2 left-1/4 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none z-0" 
        style={{ y: glow1Y }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/4 translate-x-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] pointer-events-none z-0" 
        style={{ y: glow2Y }}
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      <div className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
              Aviation-Grade Digital Experiences
            </span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[90px] leading-[1.05] font-bold text-foreground max-w-4xl relative">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              {words.map((word, i) => {
                const isGradient = ["one", "line", "at", "a", "time"].includes(word);
                return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                    className={isGradient ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#EC4899]" : ""}
                  >
                    {isGradient ? (
                      <ScrambleText text={word} delay={getDelayForGradientWord(word)} />
                    ) : (
                      word
                    )}
                  </motion.span>
                );
              })}
            </div>
            
            {/* Animated underline */}
            <svg className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-4 overflow-visible" viewBox="0 0 100 8" preserveAspectRatio="none">
              <motion.path 
                d="M 0 2 Q 50 10 100 2" 
                fill="transparent" 
                stroke="url(#underline-gradient)" 
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.2, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="underline-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light mt-6"
          >
            I engineer high-performance web applications with striking aesthetics and relentless precision.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 w-full"
          >
            <RippleButton asChild className="rounded-full">
              <Button size="lg" className="rounded-full px-8 py-6 text-lg w-full sm:w-auto hover:scale-105 transition-transform animate-pulse-glow border border-primary/50" asChild>
                <a href="#projects">View Work</a>
              </Button>
            </RippleButton>
            <div className="relative group w-full sm:w-auto rounded-full">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-sm duration-500"></div>
              <RippleButton asChild className="rounded-full relative z-10 w-full">
                <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg w-full bg-background border-white/10 hover:bg-background/80 transition-all" asChild>
                  <a href="#contact">Contact Me</a>
                </Button>
              </RippleButton>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs tracking-[0.3em] uppercase font-semibold text-primary/80">Scroll</span>
        <motion.div 
          className="w-px h-16 bg-gradient-to-b from-primary/80 to-transparent"
          animate={{ height: ["0px", "64px", "0px"], opacity: [0, 1, 0], y: [0, 0, 32] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
