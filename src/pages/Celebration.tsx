import { useNavigate } from "react-router-dom";
import FloatingHearts from "@/components/FloatingHearts";
import iconPhotos from "@/assets/icon-photos.png";
import iconLetter from "@/assets/icon-letter.png";
import iconFlowers from "@/assets/icon-flowers.png";

const Celebration = () => {
  const navigate = useNavigate();

  const sections = [
    { img: iconPhotos, label: "Photos", path: "/forever-together" },
    { img: iconLetter, label: "Letter", path: "/words-from-heart" },
    { img: iconFlowers, label: "Flowers", path: "/flowers-for-love" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[hsl(340,70%,45%)]">
      <FloatingHearts />
      <div className="relative z-10 flex flex-col items-center gap-8 animate-scale-in text-center px-4">
        <div className="text-8xl sm:text-9xl">🥰</div>

        <h1
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground drop-shadow-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          OMG, you said yes!
        </h1>

        <div className="flex gap-6 sm:gap-10 mt-6">
          {sections.map((section) => (
            <button
              key={section.path}
              onClick={() => navigate(section.path)}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-[hsl(340,80%,90%)]/80 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden p-2">
                <img src={section.img} alt={section.label} className="w-full h-full object-contain" />
              </div>
              <span
                className="text-primary-foreground/90 text-sm sm:text-base font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Celebration;
