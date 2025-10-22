import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Music } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export const Footer = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <footer className="relative py-20 lg:py-32 bg-gradient-to-b from-background to-muted/50 border-t border-accent/20">
      <div className="container px-4">
        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            ¿Listo para construir{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              tu MVP
            </span>?
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Únete a la próxima generación de emprendedores tecnológicos de LATAM
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" className="text-lg" asChild>
              <a href="https://typeform.com" target="_blank" rel="noopener noreferrer">
                Aplicar ahora →
              </a>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="text-lg border-accent/50 hover:border-accent hover:bg-accent/10"
              onClick={() => setShowVideo(true)}
            >
              Ver video de Andrés
            </Button>
          </div>
        </div>
        
        {/* Divider */}
        <div className="max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent mb-12" />
        
        {/* Bottom Section */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
                NEXT
              </div>
              <p className="text-sm text-muted-foreground">
                La próxima generación de LATAM
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-accent/30 hover:border-accent flex items-center justify-center transition-colors hover:bg-accent/10"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-accent/30 hover:border-accent flex items-center justify-center transition-colors hover:bg-accent/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-accent/30 hover:border-accent flex items-center justify-center transition-colors hover:bg-accent/10"
                aria-label="TikTok"
              >
                <Music className="w-5 h-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-center mt-12 text-sm text-muted-foreground">
            <p>© 2025 NEXT. Todos los derechos reservados.</p>
            <div className="flex justify-center gap-6 mt-2">
              <a href="#" className="hover:text-accent transition-colors">
                Política de privacidad
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Términos y condiciones
              </a>
            </div>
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
    </footer>
  );
};
