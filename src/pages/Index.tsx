import { Hero3D } from "@/components/Hero3D";
import { WhatIsNext } from "@/components/WhatIsNext";
import { ProgramCards } from "@/components/ProgramCards";
import { Journey } from "@/components/Journey";
import { Mentors } from "@/components/Mentors";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { DockDemo } from "@/components/DockDemo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Integrated Header + Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
        {/* Dock Navigation - Integrated with hero background */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/95 via-background/90 to-transparent backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <DockDemo />
          </div>
        </div>
        
        {/* Hero Section - No separate background */}
        <div className="pt-20">
          <Hero3D />
        </div>
      </div>
      
      <WhatIsNext />
      <ProgramCards />
      <Journey />
      <Mentors />
      <TestimonialsSlider />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
