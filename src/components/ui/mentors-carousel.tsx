"use client";

import { useState } from "react";
import CardFlipCarousel from "./card-flip-carousel";

// Get mentor image from public folder - Normalize filenames
const getMentorImage = (name: string) => {
  const normalized = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents/tildes
    .replace(/\s+/g, "-") // Spaces to dashes
    .toLowerCase();
  return `/mentors/${normalized}.jpg`;
};

function MentorsCarousel() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="w-full py-12 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
            Aprende de los <span className="text-accent">mejores</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Mentores de las empresas más innovadoras de Latinoamérica
          </p>
        </div>
        <CardFlipCarousel />
      </div>
    </div>
  );
}

export { MentorsCarousel };
