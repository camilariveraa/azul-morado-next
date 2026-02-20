import { Hero3D } from "@/components/Hero3D";
import { WhatIsNext } from "@/components/WhatIsNext";
import { ProgramCards } from "@/components/ProgramCards";
import { Journey } from "@/components/Journey";
import { Mentors } from "@/components/Mentors";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { Webinars } from "@/components/Webinars";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { DockDemo } from "@/components/DockDemo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Integrated Header + Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
        {/* Dock Navigation - Integrated with hero background */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/95 via-background/90 to-transparent backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-4 py-4">
            <DockDemo />
          </div>
        </div>
        
        {/* Hero Section */}
        <div className="pt-20">
          <Hero3D />
        </div>
        
        {/* Fluid transition overlay to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>
      
      {/* Visual connector line */}
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-accent/60 via-accent/30 to-transparent -mt-10" />
      </div>
      
      {/* Sections with fluid spacing and overlaps */}
      <div className="relative">
        <WhatIsNext />
        
        {/* Transition overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none bg-gradient-to-b from-transparent to-muted/20" />
      </div>
      
      <div className="relative -mt-0 lg:-mt-16">
        <ProgramCards />
        
        {/* Glowing connector */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      </div>
      
      <div className="relative -mt-0 lg:-mt-12">
        <Journey />
        
        {/* Radial glow transition */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      </div>
      
      <div className="relative -mt-0 lg:-mt-16">
        <Mentors />
        
        {/* Subtle gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none bg-gradient-to-b from-transparent via-background/30 to-background/60" />
      </div>
      
      <div className="relative -mt-0 lg:-mt-12">
        <TestimonialsSlider />
      </div>
      
      <div id="webinars" className="relative -mt-0 lg:-mt-8">
        <Webinars />
        
        {/* Transition overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none bg-gradient-to-b from-transparent to-muted/20" />
      </div>
      
      <div className="relative -mt-0 lg:-mt-8">
        <FAQ />
        
        {/* Final transition to footer */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none bg-gradient-to-b from-transparent to-muted/30" />
      </div>
      
      <div className="relative -mt-0 lg:-mt-8">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
