import React from "react";
import { cn } from "@/lib/utils";

interface TimelineItem {
  title: string;
  content: React.ReactNode;
}

interface TimelineProps {
  data: TimelineItem[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ data, className }) => {
  return (
    <div className={cn("relative", className)}>
      {/* Timeline line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/60 to-accent/20 hidden md:block" />
      
      <div className="space-y-8">
        {data.map((item, index) => (
          <div key={index} className="relative flex items-start gap-6">
            {/* Timeline dot */}
            <div className="flex-shrink-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center relative z-10 hidden md:flex">
              <div className="w-3 h-3 bg-background rounded-full" />
            </div>
            
            {/* Content */}
            <div className="flex-1 space-y-2">
              <h3 className="text-2xl font-semibold text-foreground">
                {item.title}
              </h3>
              <div className="text-muted-foreground">
                {item.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};