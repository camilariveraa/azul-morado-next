import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface DockProps {
  className?: string
  items: {
    icon: LucideIcon
    label: string
    onClick?: () => void
  }[]
}

interface DockIconButtonProps {
  icon: LucideIcon
  label: string
  onClick?: () => void
  className?: string
}

// Removed floating animation for static dock

const DockIconButton = React.forwardRef<HTMLButtonElement, DockIconButtonProps>(
  ({ icon: Icon, label, onClick, className }, ref) => {
    return (
      <button
        ref={ref}
        onClick={onClick}
        className={cn(
          "relative group px-3 py-2 rounded-lg",
          "hover:bg-accent/10 transition-colors",
          "text-base font-medium flex items-center gap-2",
          className
        )}
      >
        <Icon className="w-4 h-4 text-foreground" />
        <span className="text-foreground">{label}</span>
      </button>
    )
  }
)
DockIconButton.displayName = "DockIconButton"

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  ({ items, className }, ref) => {
    return (
      <div ref={ref} className={cn("w-full flex items-center justify-between p-2", className)}>
        {/* Logo/Brand */}
        <div className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="NEXT Logo" 
            className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain"
            onError={(e) => {
              // Fallback si no existe el logo
              e.currentTarget.style.display = 'none';
              const nextSibling = e.currentTarget.nextElementSibling as HTMLElement;
              if (nextSibling) nextSibling.style.display = 'flex';
            }}
          />
          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg bg-gradient-primary flex items-center justify-center" style={{display: 'none'}}>
            <span className="text-white font-bold text-xl sm:text-2xl lg:text-4xl">N</span>
          </div>
        </div>
        
        {/* Navigation Items */}
        <div
          className={cn(
            "flex items-center gap-1",
            "bg-transparent"
          )}
        >
          {items.map((item) => (
            <DockIconButton key={item.label} {...item} />
          ))}
        </div>
      </div>
    )
  }
)
Dock.displayName = "Dock"

export { Dock }
