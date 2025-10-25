import React, { useState } from "react";
import { Star, Linkedin } from "lucide-react";

const CardFlipCarousel = () => {
  const mentorsData = [
    {
      name: "Martha Hurtado",
      title: "Angel Investor & Entrepreneurship",
      image: "/mentors/martha-hurtado.jpg",
      linkedin: "https://linkedin.com/in/marthahurtadocarrasco",
    },
    {
      name: "Mateo Bolivar",
      title: "Founder & CEO at Contler",
      image: "/mentors/mateo-bolivar.jpg",
      linkedin: "https://linkedin.com/in/mateo-bolívar",
    },
    {
      name: "Julián Otálora",
      title: "CEO of Fluxi",
      image: "/mentors/julian-otalora.jpg",
      linkedin: "https://linkedin.com/in/julián-otálora-6764a516b",
    },
    {
      name: "Fernando Hamon",
      title: "Founding Team AISummit 2026 & Chief of Staff Colombia Tech Week",
      image: "/mentors/fernando-hamon.jpg",
      linkedin: "https://linkedin.com/in/fernandohamon",
    },
    {
      name: "Dylan Rosemberg",
      title: "Founder & CEO Growth Rockstar",
      image: "/mentors/dylan-rosemberg.jpg",
      linkedin: "https://linkedin.com/in/dylanrosemberg",
    },
    {
      name: "María José Echeverri",
      title: "Co-founder at Colombia Tech Week",
      image: "/mentors/maria-jose-echeverri.jpg",
      linkedin: "https://linkedin.com/in/maria-josé-echeverri-giraldo",
    },
    {
      name: "Nicolás Cruz",
      title: "Co-founder at Colombia Tech Week & Phylo Legal",
      image: "/mentors/nicolas-cruz.jpg",
      linkedin: "https://linkedin.com/in/nicolascruzf",
    },
    {
      name: "Samuel Santa",
      title: "Co-founder Camaral, Grayola & Suuper",
      image: "/mentors/samuel-santa.jpg",
      linkedin: "https://linkedin.com/in/devsanta",
    },
    {
      name: "Nicolás Rojas",
      title: "CEO & Founder Dapta",
      image: "/mentors/nicolas-rojas.jpg",
      linkedin: "https://linkedin.com/in/nicolasimagine",
    },
    {
      name: "Juan Pisco",
      title: "CEO & Co-founder Cifrato (YC W25)",
      image: "/mentors/juan-pisco.jpg",
      linkedin: "https://linkedin.com/in/juan-pisco",
    },
    {
      name: "Juan Sebastián Henao",
      title: "Co-Founder Alter & Lab10",
      image: "/mentors/juan-sebastian-henao.jpg",
      linkedin: "https://linkedin.com/in/juanhenaoparra",
    },
    {
      name: "Valentina Ponce de León",
      title: "Co-Founder Alter & Lab10",
      image: "/mentors/valentina-ponce-de-leon.jpg",
      linkedin: "https://linkedin.com/in/vpdl",
    },
    {
      name: "Daniel Bilbao",
      title: "Co-founder & CEO Truora",
      image: "/mentors/daniel-bilbao.jpg",
      linkedin: "https://linkedin.com/in/danielbilbao",
    },
    {
      name: "Andrés Bilbao",
      title:
        "Rappi Co-Founder, 30X Co-Founder, Makers Founder, Next Co-Founder & Achievers Co-Founder",
      image: "/mentors/andres-bilbao.jpg",
      linkedin: "https://linkedin.com/in/ahbilbao",
    },
  ];

  const cards = mentorsData.map((mentor) => ({
    front: mentor.image,
    title: mentor.name,
    subtitle: mentor.title,
    backTitle: "Mentor Details",
    backContent:
      "Learn from successful entrepreneurs and innovators in the tech industry.",
    rating: 5,
    price: "$299",
    linkedin: mentor.linkedin,
  }));

  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="flex gap-6 flex-nowrap">
      {cards.map((card, index) => (
        <div
          className="relative flex-shrink-0"
          key={index}
          onMouseEnter={() => setHoveredCard(index)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div
            className="relative w-64 h-80"
            style={{
              transformStyle: "preserve-3d",
              transition: "transform 0.6s",
              transform:
                hoveredCard === index ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* front side  */}
            <div
              className="absolute inset-0 w-full h-full rounded-2xl bg-gray-900 overflow-hidden shadow-2xl border border-white/20 flex flex-col"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="flex justify-center mt-6">
                <img
                  src={card.front}
                  alt={card.title}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white/20"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center items-center text-center px-6 pb-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-300 mb-4">{card.subtitle}</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className={`w-4 h-4 ${
                        index < Math.floor(card.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-400"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-300">
                    {card.rating}
                  </span>
                </div>
              </div>
            </div>

            {/* back side  */}
            <div
              className="absolute inset-0 w-full h-full rounded-2xl bg-gray-800 p-6 text-white shadow-2xl flex flex-col"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <div className="flex-1 flex flex-col justify-center items-center text-center">
                <h2 className="text-xl font-bold mb-4">{card.backTitle}</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {card.backContent}
                </p>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className={`w-4 h-4 ${
                        index < Math.floor(card.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-400"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-300">
                    {card.rating}
                  </span>
                </div>
              </div>
              <div className="flex justify-center">
                <a
                  href={card.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 rounded-lg py-2 px-4 transition-colors flex items-center"
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardFlipCarousel;
