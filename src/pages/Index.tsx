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
      
      {/* Sections with generous spacing */}
      <div className="py-24">
        <WhatIsNext />
      </div>
      
      <div className="py-24">
        <ProgramCards />
      </div>
      
      <div className="py-24">
        <Journey />
      </div>
      
      <div className="py-24">
        <Mentors />
      </div>
      
      <div className="py-24">
        <TestimonialsSlider />
      </div>
      
      <div id="webinars" className="py-24">
        <Webinars />
      </div>
      
      <div className="py-24">
        <FAQ />
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
