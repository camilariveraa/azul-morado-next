"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/shadcn-carousel";

// Get mentor image from public folder
const getMentorImage = (name: string) => {
  return `/mentors/${name}`;
};

const mentorsData = [
  {
    name: "Martha Hurtado",
    title: "Angel Investor & Entrepreneurship",
    image: getMentorImage("Martha Hurtado.jpg"),
    linkedin: "https://linkedin.com/in/marthahurtadocarrasco"
  },
  {
    name: "Mateo Bolivar",
    title: "Founder & CEO at Contler",
    image: getMentorImage("Mateo Bolivar.jpg"),
    linkedin: "https://linkedin.com/in/mateo-bolívar"
  },
  {
    name: "Julián Otálora",
    title: "CEO of Fluxi",
    image: getMentorImage("Julián Otálora.jpg"),
    linkedin: "https://linkedin.com/in/julián-otálora-6764a516b"
  },
  {
    name: "Fernando Hamon",
    title: "Founding Team AISummit 2026 & Chief of Staff Colombia Tech Week",
    image: getMentorImage("Fernando Hamón.jpg"),
    linkedin: "https://linkedin.com/in/fernandohamon"
  },
  {
    name: "Dylan Rosemberg",
    title: "Founder & CEO Growth Rockstar",
    image: getMentorImage("Dylan Rosemberg.jpg"),
    linkedin: "https://linkedin.com/in/dylanrosemberg"
  },
  {
    name: "María José Echeverri",
    title: "Co-founder at Colombia Tech Week",
    image: getMentorImage("María José Echeverri.jpg"),
    linkedin: "https://linkedin.com/in/maria-josé-echeverri-giraldo"
  },
  {
    name: "Nicolás Cruz",
    title: "Co-founder at Colombia Tech Week & Phylo Legal",
    image: getMentorImage("Nicolás Cruz.jpg"),
    linkedin: "https://linkedin.com/in/nicolascruzf"
  },
  {
    name: "Samuel Santa",
    title: "Co-founder Camaral, Grayola & Suuper",
    image: getMentorImage("Samuel Santa.jpg"),
    linkedin: "https://linkedin.com/in/devsanta"
  },
  {
    name: "Nicolás Rojas",
    title: "CEO & Founder Dapta",
    image: getMentorImage("Nicolás Rojas.jpg"),
    linkedin: "https://linkedin.com/in/nicolasimagine"
  },
  {
    name: "Juan Pisco",
    title: "CEO & Co-founder Cifrato (YC W25)",
    image: getMentorImage("Juan Pisco.jpg"),
    linkedin: "https://linkedin.com/in/juan-pisco"
  },
  {
    name: "Juan Sebastián Henao",
    title: "Co-Founder Alter & Lab10",
    image: getMentorImage("Juan Sebastián Henao.jpg"),
    linkedin: "https://linkedin.com/in/juanhenaoparra"
  },
  {
    name: "Valentina Ponce de León",
    title: "Co-Founder Alter & Lab10",
    image: getMentorImage("Valentina Ponce de León.jpg"),
    linkedin: "https://linkedin.com/in/vpdl"
  },
  {
    name: "Daniel Bilbao",
    title: "Co-founder & CEO Truora",
    image: getMentorImage("Daniel Bilbao.jpg"),
    linkedin: "https://linkedin.com/in/danielbilbao"
  },
  {
    name: "Andrés Bilbao",
    title: "Rappi Co-Founder, 30X Co-Founder, Makers Founder, Next Co-Founder & Achievers Co-Founder",
    image: getMentorImage("Andrés Bilbao.jpg"),
    linkedin: "https://linkedin.com/in/ahbilbao"
  }
];

function MentorsCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const timer = setTimeout(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 2000); // Cambia cada 2 segundos para velocidad similar a testimonios

    return () => clearTimeout(timer);
  }, [api, current]);

  return (
    <div className="w-full py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-6">
          <div className="text-center space-y-4">
            <h2 className="text-6xl md:text-7xl font-semibold">
              Aprende de los <span className="text-accent">mejores</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mentores de las empresas más innovadoras de Latinoamérica
            </p>
          </div>
          
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {mentorsData.map((mentor, index) => (
                <CarouselItem className="basis-full sm:basis-4/5 md:basis-1/2 lg:basis-1/3 xl:basis-1/4" key={index}>
                  <div className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-accent/20 hover:border-accent/50 transition-all duration-300 min-h-64">
                    {/* LinkedIn logo in top right corner */}
                    <a
                      href={mentor.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-3 right-3 w-8 h-8 sm:w-6 sm:h-6 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                      aria-label={`LinkedIn de ${mentor.name}`}
                    >
                      <svg className="w-4 h-4 sm:w-3 sm:h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-accent/20">
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {mentor.name}
                    </h3>
                    
                    <p className="text-xs text-muted-foreground leading-tight">
                      {mentor.title}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export { MentorsCarousel };
