import { Dock } from "@/components/ui/dock-two"
import {
  Home,
  Info,
  BookOpen,
  Map,
  Users,
  MessageSquare,
  HelpCircle,
  Mail
} from "lucide-react"

function DockDemo() {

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
      icon: HelpCircle, 
      label: "FAQ", 
      onClick: () => scrollToSection('faq')
    },
    { 
      icon: Mail, 
      label: "Contacto", 
      onClick: () => scrollToSection('footer')
    }
  ]

  return <Dock items={items} />
}

export { DockDemo }
