import { motion } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";

const sections = ["Hero", "Services", "Process", "Projects", "Tech", "Testimonials", "Insights", "About", "Contact"];

export function SideNav() {
  const activeSection = useActiveSection(sections.map((s) => s.toLowerCase()));

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-4">
      {/* The connecting line */}
      <div className="absolute top-0 bottom-0 w-[1px] bg-white/10 -z-10" />

      {sections.map((section) => {
        const id = section.toLowerCase();
        const isActive = activeSection === id;

        return (
          <div key={id} className="relative group flex items-center justify-center w-6 h-6">
            <button
              onClick={() => handleScroll(id)}
              className="relative flex items-center justify-center w-full h-full focus:outline-none"
              aria-label={`Scroll to ${section}`}
            >
              <motion.div
                layout
                initial={false}
                animate={{
                  width: isActive ? 12 : 8,
                  height: isActive ? 12 : 8,
                  backgroundColor: isActive ? "#8B5CF6" : "rgba(255,255,255,0.2)",
                  boxShadow: isActive ? "0 0 10px rgba(139,92,246,0.8)" : "none",
                }}
                className="rounded-full"
              />
            </button>

            {/* Tooltip */}
            <motion.div
              initial={{ x: 10, opacity: 0 }}
              whileHover={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute right-8 px-2 py-1 rounded bg-background/90 backdrop-blur border border-white/10 text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100"
            >
              {section}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
