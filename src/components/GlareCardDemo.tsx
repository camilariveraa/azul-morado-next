import { GlareCard } from "@/components/ui/glare-card";
import { Brain, Rocket, Users } from "lucide-react";

export function GlareCardDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      <GlareCard className="flex flex-col items-center justify-center">
        <Brain className="h-14 w-14 text-white" strokeWidth={1.5} />
        <h3 className="text-xl font-semibold text-white mt-4">IA Aplicada</h3>
        <p className="text-sm text-gray-300 text-center mt-2">
          Herramientas de IA generativa
        </p>
      </GlareCard>
      
      <GlareCard className="flex flex-col items-center justify-center">
        <img
          className="h-full w-full absolute inset-0 object-cover"
          src="https://images.unsplash.com/photo-1512618831669-521d4b375f5d?q=80&w=3388&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Emprendimiento"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="relative z-10 flex flex-col items-center justify-end h-full p-6">
          <Rocket className="h-14 w-14 text-white mb-4" strokeWidth={1.5} />
          <h3 className="text-xl font-semibold text-white">Emprendimiento</h3>
          <p className="text-sm text-gray-300 text-center mt-2">
            Construye tu MVP
          </p>
        </div>
      </GlareCard>
      
      <GlareCard className="flex flex-col items-start justify-end py-8 px-6">
        <Users className="h-12 w-12 text-white mb-4" strokeWidth={1.5} />
        <p className="font-bold text-white text-lg">Comunidad NEXT</p>
        <p className="font-normal text-base text-neutral-200 mt-4">
          Conecta con jóvenes emprendedores de toda Latinoamérica y accede a mentores expertos.
        </p>
      </GlareCard>
    </div>
  );
}
