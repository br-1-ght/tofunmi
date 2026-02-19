import { useNavigate } from "react-router-dom";
import FloatingHearts from "@/components/FloatingHearts";
import couplePhoto1 from "@/assets/couple-photo-1.jpeg";
import couplePhoto2 from "@/assets/couple-photo-2.jpeg";
import couplePhoto3 from "@/assets/couple-photo-3.jpeg";
import couplePhoto4 from "@/assets/couple-photo-4.jpeg";

const ForeverTogether = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-10">
        <h1
          className="text-4xl sm:text-6xl font-bold text-primary text-center mb-10 drop-shadow"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          FOREVER TOGETHER
        </h1>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 justify-center">
          {/* Left Photos */}
          <div className="flex flex-col gap-4">
            <div className="w-56 h-72 rounded-xl border-4 border-primary/30 overflow-hidden shadow-xl bg-secondary">
              <img src={couplePhoto1} alt="Us together" className="w-full h-full object-cover" />
            </div>
            <div className="w-56 h-72 rounded-xl border-4 border-primary/30 overflow-hidden shadow-xl bg-secondary">
              <img src={couplePhoto2} alt="Us together" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Sticky Note - Center */}
          <div className="relative bg-[hsl(40,60%,96%)] rounded-lg shadow-lg p-8 max-w-xs transform rotate-1 self-center">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-[hsl(340,40%,85%)] rounded-sm opacity-70" />
            <p className="text-lg text-foreground leading-relaxed" style={{ fontFamily: "'Dancing Script', cursive" }}>
              ❤️ We've shared so many special memories together, and I can't wait to create more! 💕
            </p>
          </div>

          {/* Right Photos */}
          <div className="flex flex-col gap-4">
            <div className="w-56 h-72 rounded-xl border-4 border-primary/30 overflow-hidden shadow-xl bg-secondary">
              <img src={couplePhoto3} alt="Us together" className="w-full h-full object-cover" />
            </div>
            <div className="w-56 h-72 rounded-xl border-4 border-primary/30 overflow-hidden shadow-xl bg-secondary">
              <img src={couplePhoto4} alt="Us together" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Click Me Button */}
      <button
        onClick={() => navigate("/words-from-heart")}
        className="fixed bottom-6 right-6 z-50 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm shadow-xl hover:scale-110 transition-transform animate-pulse-heart"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Click Me! 💕
      </button>
    </div>
  );
};

export default ForeverTogether;
