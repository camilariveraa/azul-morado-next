import { Hero3D } from "@/components/Hero3D";
import { WhatIsNext } from "@/components/WhatIsNext";
import { ProgramCards } from "@/components/ProgramCards";
import { Journey } from "@/components/Journey";
import { Mentors } from "@/components/Mentors";
import { SuccessStories } from "@/components/SuccessStories";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero3D />
      <WhatIsNext />
      <ProgramCards />
      <Journey />
      <Mentors />
      <SuccessStories />
      <TestimonialsSlider />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
