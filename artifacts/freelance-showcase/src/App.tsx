import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Testimonials } from "@/components/Testimonials";
import { BlogTeaser } from "@/components/BlogTeaser";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SectionDivider } from "@/components/SectionDivider";
import { SideNav } from "@/components/SideNav";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useScroll, AnimatePresence } from "framer-motion";

const queryClient = new QueryClient();

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[200] bg-gradient-to-r from-primary via-accent to-[#EC4899]"
      style={{ scaleX }}
    />
  );
}


function CursorSpotlight() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[100] w-[400px] h-[400px] rounded-full mix-blend-screen"
      style={{
        background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
        x: cursorX,
        y: cursorY,
      }}
    />
  );
}

function NavFlash({ flashKey }: { flashKey: number }) {
  return (
    <AnimatePresence>
      {flashKey > 0 && (
        <motion.div
          key={flashKey}
          initial={{ x: "-100vw", opacity: 1 }}
          animate={{ x: "100vw", opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed top-0 left-0 w-2 h-full z-[150] pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.5), transparent)",
            boxShadow: "0 0 40px 10px rgba(139,92,246,0.2)"
          }}
        />
      )}
    </AnimatePresence>
  );
}

function AmbientOrbs() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <motion.div 
        className="absolute top-[10%] left-[-10%] rounded-full blur-[120px] mix-blend-screen"
        style={{ width: 800, height: 800, background: "rgba(139,92,246,0.05)" }}
        animate={{ y: [0, -60, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-[-10%] right-[-10%] rounded-full blur-[120px] mix-blend-screen"
        style={{ width: 600, height: 600, background: "rgba(245,158,11,0.05)" }}
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-[40%] right-[10%] rounded-full blur-[120px] mix-blend-screen"
        style={{ width: 400, height: 400, background: "rgba(236,72,153,0.04)" }}
        animate={{ x: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Portfolio() {
  const [flashKey, setFlashKey] = useState(0);
  const triggerFlash = () => setFlashKey((k) => k + 1);

  return (
    <div className="min-h-screen w-full bg-background text-foreground dark selection:bg-primary selection:text-white relative overflow-x-hidden">
      <AmbientOrbs />
      <NavFlash flashKey={flashKey} />
      <CursorSpotlight />
      <ScrollProgress />
      <SideNav />
      <Nav triggerFlash={triggerFlash} />
      <main>
        <Hero />
        <StatsBar />
        <SectionDivider fromColor="#101016" toColor="var(--background)" type="wave" />
        <Services />
        <SectionDivider fromColor="var(--background)" toColor="var(--background)" type="diagonal" />
        <Process />
        <SectionDivider fromColor="var(--background)" toColor="var(--card)" type="wave" />
        <Projects />
        <SectionDivider fromColor="var(--card)" toColor="#0d0d12" type="diagonal" />
        <TechStack />
        <SectionDivider fromColor="#0d0d12" toColor="var(--background)" type="wave" />
        <Testimonials />
        <SectionDivider fromColor="var(--background)" toColor="var(--background)" type="diagonal" />
        <BlogTeaser />
        <SectionDivider fromColor="var(--background)" toColor="var(--card)" type="wave" />
        <About />
        <SectionDivider fromColor="var(--card)" toColor="var(--background)" type="diagonal" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
