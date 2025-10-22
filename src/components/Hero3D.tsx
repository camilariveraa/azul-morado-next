import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Play, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/splite";

export const Hero3D = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Card className="w-full min-h-screen bg-background/95 relative overflow-hidden border-0 rounded-none">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="#A88CFF"
        />
        
        <div className="flex flex-col lg:flex-row h-full min-h-screen">
          {/* Left content */}
          <div className="flex-1 p-8 lg:p-16 relative z-10 flex flex-col justify-center">
            <div className="max-w-2xl space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
                  Construye el futuro de{" "}
                  <span className="bg-gradient-primary bg-clip-text text-transparent">
                    Latinoamérica
                  </span>
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground">
                  Programa intensivo de 8 semanas en IA y Emprendimiento para jóvenes de 13 a 18 años.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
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

              {/* Stats or badges */}
              <div className="flex flex-wrap gap-8 pt-8 border-t border-accent/20">
                <div>
                  <div className="text-3xl font-bold text-accent">8</div>
                  <div className="text-sm text-muted-foreground">Semanas</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent">100%</div>
                  <div className="text-sm text-muted-foreground">Virtual</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent">LATAM</div>
                  <div className="text-sm text-muted-foreground">Pan-regional</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content - 3D Scene */}
          <div className="flex-1 relative min-h-[500px] lg:min-h-screen">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary-end/20" />
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>
      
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
