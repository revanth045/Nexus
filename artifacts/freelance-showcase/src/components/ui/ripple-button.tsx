import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function RippleButton({ children, className = "", onClick, asChild: _asChild, ...props }: React.HTMLAttributes<HTMLDivElement> & { asChild?: boolean }) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);

    if (onClick) {
      onClick(e);
    }
  };

  return (
    <div
      className={`relative overflow-hidden inline-flex ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ scale: 0, opacity: 0.4 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            onAnimationComplete={() => {
              setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
            }}
            className="absolute rounded-full pointer-events-none bg-white/25 z-50"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: "100px",
              height: "100px",
              marginLeft: "-50px",
              marginTop: "-50px",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
