import { Hero3D } from "@/components/Hero3D";
import { WhatIsNext } from "@/components/WhatIsNext";
import { Journey } from "@/components/Journey";
import { Mentors } from "@/components/Mentors";
import { FAQ } from "@/components/FAQ";
import { FellowshipContent } from "@/components/FellowshipContent";
import { Footer } from "@/components/Footer";
import { DockDemo } from "@/components/DockDemo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Integrated Header + Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
        {/* Dock Navigation */}
        <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/95 via-background/90 to-transparent backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-4 py-4">
            <DockDemo />
          </div>
        </div>
        
        {/* Hero Section */}
        <div className="pt-20">
          <Hero3D />
        </div>
      </div>
      
      {/* Sections with consistent spacing */}
      <WhatIsNext />
      <Journey />
      <Mentors />
      <FellowshipContent />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
