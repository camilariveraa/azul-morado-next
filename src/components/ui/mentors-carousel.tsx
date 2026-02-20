"use client";

import { useState, useEffect } from "react";
import CardFlipCarousel from "./card-flip-carousel";
import { motion, useAnimation } from "framer-motion";

function MentorsCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (!isPaused) {
      controls.start({
        x: "-50%",
        transition: {
          duration: 15,
          ease: "linear",
        },
      });
    } else {
      controls.stop();
    }
  }, [isPaused, controls]);

  const handleAnimationComplete = () => {
    if (!isPaused) {
      controls.set({ x: 0 });
      controls.start({
        x: "-50%",
        transition: {
          duration: 15,
          ease: "linear",
        },
      });
    }
  };

  return (
    <div className="w-full py-12 lg:py-24 overflow-hidden" id="mentors-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            Aprende de los <span className="text-accent">mejores</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Mentores de las empresas más innovadoras de Latinoamérica
          </p>
        </div>
        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={controls}
            onAnimationComplete={handleAnimationComplete}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <CardFlipCarousel />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export { MentorsCarousel };
