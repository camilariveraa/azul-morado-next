"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

// Get mentor image from public folder - Normalize filenames
const getMentorImage = (name: string) => {
  const normalized = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents/tildes
    .replace(/\s+/g, "-") // Spaces to dashes
    .toLowerCase();
  return `/mentors/${normalized}.jpg`;
};

const mentorsData = [
  {
    name: "Martha Hurtado",
    title: "Angel Investor & Entrepreneurship",
    image: getMentorImage("Martha Hurtado"),
    linkedin: "https://linkedin.com/in/marthahurtadocarrasco"
  },
  {
    name: "Mateo Bolivar",
    title: "Founder & CEO at Contler",
    image: getMentorImage("Mateo Bolivar"),
    linkedin: "https://linkedin.com/in/mateo-bolívar"
  },
  {
    name: "Julián Otálora",
    title: "CEO of Fluxi",
    image: getMentorImage("Julián Otálora"),
    linkedin: "https://linkedin.com/in/julián-otálora-6764a516b"
  },
  {
    name: "Fernando Hamon",
    title: "Founding Team AISummit 2026 & Chief of Staff Colombia Tech Week",
    image: getMentorImage("Fernando Hamón"),
    linkedin: "https://linkedin.com/in/fernandohamon"
  },
  {
    name: "Dylan Rosemberg",
    title: "Founder & CEO Growth Rockstar",
    image: getMentorImage("Dylan Rosemberg"),
    linkedin: "https://linkedin.com/in/dylanrosemberg"
  },
  {
    name: "María José Echeverri",
    title: "Co-founder at Colombia Tech Week",
    image: getMentorImage("María José Echeverri"),
    linkedin: "https://linkedin.com/in/maria-josé-echeverri-giraldo"
  },
  {
    name: "Nicolás Cruz",
    title: "Co-founder at Colombia Tech Week & Phylo Legal",
    image: getMentorImage("Nicolás Cruz"),
    linkedin: "https://linkedin.com/in/nicolascruzf"
  },
  {
    name: "Samuel Santa",
    title: "Co-founder Camaral, Grayola & Suuper",
    image: getMentorImage("Samuel Santa"),
    linkedin: "https://linkedin.com/in/devsanta"
  },
  {
    name: "Nicolás Rojas",
    title: "CEO & Founder Dapta",
    image: getMentorImage("Nicolás Rojas"),
    linkedin: "https://linkedin.com/in/nicolasimagine"
  },
  {
    name: "Juan Pisco",
    title: "CEO & Co-founder Cifrato (YC W25)",
    image: getMentorImage("Juan Pisco"),
    linkedin: "https://linkedin.com/in/juan-pisco"
  },
  {
    name: "Juan Sebastián Henao",
    title: "Co-Founder Alter & Lab10",
    image: getMentorImage("Juan Sebastián Henao"),
    linkedin: "https://linkedin.com/in/juanhenaoparra"
  },
  {
    name: "Valentina Ponce de León",
    title: "Co-Founder Alter & Lab10",
    image: getMentorImage("Valentina Ponce de León"),
    linkedin: "https://linkedin.com/in/vpdl"
  },
  {
    name: "Daniel Bilbao",
    title: "Co-founder & CEO Truora",
    image: getMentorImage("Daniel Bilbao"),
    linkedin: "https://linkedin.com/in/danielbilbao"
  },
  {
    name: "Andrés Bilbao",
    title: "Rappi Co-Founder, 30X Co-Founder, Makers Founder, Next Co-Founder & Achievers Co-Founder",
    image: getMentorImage("Andrés Bilbao"),
    linkedin: "https://linkedin.com/in/ahbilbao"
  }
];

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

        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={isPaused ? {} : { x: ["0%", "-50%"] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {/* Duplicate array for seamless loop */}
            {[...mentorsData, ...mentorsData].map((mentor, index) => (
              <div key={index} className="flex-shrink-0 w-[280px] sm:w-[300px]">
                <div className="relative group h-full p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-accent/20 hover:border-accent/50 transition-all duration-300">
                  <a
                    href={mentor.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                    aria-label={`LinkedIn de ${mentor.name}`}
                  >
                    <Linkedin className="w-4 h-4 text-white" />
                  </a>

                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg";
                      }}
                      loading="lazy"
                      className="w-full h-full rounded-full object-cover border-4 border-accent/20"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-center mb-2 text-foreground">
                    {mentor.name}
                  </h3>
                  <p className="text-sm text-muted-foreground text-center leading-snug">
                    {mentor.title}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6 opacity-60">
          {isPaused ? "Pausado" : "Desliza o haz hover para pausar"}
        </p>
      </div>
    </div>
  );
}

export { MentorsCarousel };
