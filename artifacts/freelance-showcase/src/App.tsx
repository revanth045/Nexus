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

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";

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

function Portfolio() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground dark selection:bg-primary selection:text-white relative overflow-x-hidden">
      <CursorSpotlight />
      <ScrollProgress />
      <Nav />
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
