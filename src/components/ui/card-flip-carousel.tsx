import React, { useState } from "react";
import { Heart, Share, Star, Linkedin } from "lucide-react";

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

  const cards = [
    {
      front: "/mentors/andres-bilbao.jpg",
      title: "Andrés Bilbao",
      subtitle:
        "Rappi Co-Founder, 30X Co-Founder, Makers Founder, Next Co-Founder & Achievers Co-Founder",
      backTitle: "Mentor Details",
      backContent:
        "Learn from successful entrepreneurs and innovators in the tech industry.",
      rating: 5,
      price: "$299",
      linkedin: "https://linkedin.com/in/ahbilbao",
    },
    {
      front: "/mentors/daniel-bilbao.jpg",
      title: "Daniel Bilbao",
      subtitle: "Co-founder & CEO Truora",
      backTitle: "Mentor Details",
      backContent:
        "Learn from successful entrepreneurs and innovators in the tech industry.",
      rating: 5,
      price: "$399",
      linkedin: "https://linkedin.com/in/danielbilbao",
    },
    {
      front: "/mentors/diana-carvajal.jpg",
      title: "Diana Carvajal",
      subtitle: "Mentor",
      backTitle: "Mentor Details",
      backContent:
        "Learn from successful entrepreneurs and innovators in the tech industry.",
      rating: 5,
      price: "$199",
      linkedin: "https://linkedin.com/in/diana-carvajal",
    },
    {
      front: "/mentors/dylan-rosemberg.jpg",
      title: "Dylan Rosemberg",
      subtitle: "Founder & CEO Growth Rockstar",
      backTitle: "Mentor Details",
      backContent:
        "Learn from successful entrepreneurs and innovators in the tech industry.",
      rating: 5,
      price: "$349",
      linkedin: "https://linkedin.com/in/dylanrosemberg",
    },
    {
      front: "/mentors/fernando-hamón.jpg",
      title: "Fernando Hamon",
      subtitle:
        "Founding Team AISummit 2026 & Chief of Staff Colombia Tech Week",
      backTitle: "Mentor Details",
      backContent:
        "Learn from successful entrepreneurs and innovators in the tech industry.",
      rating: 5,
      price: "$249",
      linkedin: "https://linkedin.com/in/fernandohamon",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen p-8">
        <div className="relative" style={{ perspective: "1500px" }}>
          <div
            className="flex justify-center items-center"
            style={{
              transform: `rotateY(${-currentIndex * 60}deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 1s cubic-bezier(0.4, 0.0, 0.2, 1)",
            }}
          >
            {cards.map((card, index) => (
              <div
                className="absolute"
                key={index}
                style={{
                  transform: `rotateY(${index * 60}deg) translateZ(350px)`,
                  transformStyle: "preserve-3d",
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className="relative w-80 h-96"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 0.6s",
                    transform:
                      hoveredCard === index
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                  }}
                >
                  {/* front side  */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/20"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <img
                      src={card.front}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-2xl font-bold mt-2">{card.title}</h3>
                      <p className="text-sm opacity-80">{card.subtitle}</p>
                      <div className="flex items-center mt-2">
                        {[...Array(5)].map((_, index) => (
                          <Star
                            key={index}
                            className={` w-4 h-4 ${
                              index < Math.floor(card.rating)
                                ? "text-yellow-400 fill-current"
                                : "text-gray-400"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm">{card.rating}</span>
                      </div>
                    </div>
                    <div className="absolute top-6 right-6">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                        <Heart className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* back side  */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 p-6 text-white shadow-2xl"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <div className="flex-flex-col h-full justify-between">
                      <div>
                        <h2 className="text-2xl font-bold mb-4">
                          {card.backTitle}
                        </h2>
                        <p className="text-white/90 mb-6 leading-relaxed">
                          {card.backContent}
                        </p>
                        <div className="flex items-center justify-between mb-4">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              className={` w-4 h-4 ${
                                index < Math.floor(card.rating)
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-400"
                              }`}
                            />
                          ))}
                          <span className="ml-2 text-sm">{card.rating}</span>
                        </div>
                        <span className="text-2xl font-bold">{card.price}</span>
                      </div>
                    </div>
                    <div className="flex">
                      <a
                        href={card.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg py-3 px-4 transition-all duration-300 flex items-center justify-center"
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
          <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-4">
            <button
              onClick={prevSlide}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardFlipCarousel;
