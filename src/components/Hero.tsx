import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Play, ExternalLink } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.jpg";

export const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary-end/10 animate-pulse" />
      
      <div className="container relative z-10 px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Construye el futuro de{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Latinoamérica
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              Programa intensivo de 8 semanas en IA y Emprendimiento para jóvenes de 13 a 18 años.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                variant="hero"
                className="text-lg"
                asChild
              >
                <a href="https://typeform.com" target="_blank" rel="noopener noreferrer">
                  Aplicar ahora
                  <ExternalLink className="ml-2 h-5 w-5" strokeWidth={1.5} />
                </a>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg border-accent/50 hover:border-accent hover:bg-accent/10"
                onClick={() => setShowVideo(true)}
              >
                <Play className="mr-2 h-5 w-5" strokeWidth={1.5} />
                Ver a Andrés Bilbao
              </Button>
            </div>
          </div>
          
          {/* Right content - Dashboard mockup */}
          <div className="relative animate-fade-in">
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <img
              src={heroDashboard}
              alt="Dashboard NEXT"
              className="relative rounded-2xl shadow-2xl shadow-primary/50 border border-accent/20"
            />
          </div>
        </div>
      </div>
      
      {/* Video Modal */}
      <Dialog open={showVideo} onOpenChange={setShowVideo}>
        <DialogContent className="max-w-4xl p-0 bg-card border-accent/30">
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Andrés Bilbao - NEXT"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};
