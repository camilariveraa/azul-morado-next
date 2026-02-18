import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Dock } from "@/components/ui/dock-two"
import {
  Home,
  Info,
  BookOpen,
  Map,
  Users,
  MessageSquare,
  HelpCircle,
  Video,
  Menu,
  Sparkles
} from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

function DockDemo() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const items = [
    { 
      icon: Home, 
      label: "Inicio", 
      onClick: () => scrollToSection('hero')
    },
    { 
      icon: Info, 
      label: "¿Qué es NEXT?", 
      onClick: () => scrollToSection('what-is-next')
    },
    { 
      icon: BookOpen, 
      label: "Programa", 
      onClick: () => scrollToSection('program')
    },
    { 
      icon: Map, 
      label: "Travesía", 
      onClick: () => scrollToSection('journey')
    },
    { 
      icon: Users, 
      label: "Mentores", 
      onClick: () => scrollToSection('mentors')
    },
    { 
      icon: MessageSquare, 
      label: "Testimonios", 
      onClick: () => scrollToSection('testimonials')
    },
    { 
      icon: Video, 
      label: "Webinars", 
      onClick: () => scrollToSection('webinars')
    },
    { 
      icon: HelpCircle, 
      label: "FAQ", 
      onClick: () => scrollToSection('faq')
    },
    {
      icon: Sparkles,
      label: "Impacto",
      onClick: () => navigate('/impacto')
    }
  ]

  return (
    <>
      {/* Mobile Menu - Solo visible en < lg */}
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="p-2 min-h-12 min-w-12 flex items-center justify-center">
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <nav className="flex flex-col gap-4 mt-8">
              {items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    item.onClick()
                    setOpen(false)
                  }}
                  className="flex items-center gap-3 p-3 hover:bg-muted rounded-lg transition-colors min-h-12"
                >
                  <item.icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="text-base">{item.label}</span>
                </button>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Dock - Solo visible en lg+ */}
      <div className="hidden lg:block">
        <Dock items={items} />
      </div>
    </>
  )
}

export { DockDemo }
