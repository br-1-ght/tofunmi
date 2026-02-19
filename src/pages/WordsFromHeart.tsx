import { useNavigate } from "react-router-dom";
import FloatingHearts from "@/components/FloatingHearts";

const WordsFromHeart = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 py-10">
        <h1
          className="text-4xl sm:text-6xl font-bold text-primary text-center mb-10 drop-shadow"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          WORDS FROM MY HEART
        </h1>

        {/* Letter */}
        <div className="relative bg-[hsl(40,60%,96%)] rounded-lg shadow-2xl p-8 sm:p-12 transform -rotate-1">
          {/* Tape decoration */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-7 bg-[hsl(340,40%,85%)] rounded-sm opacity-70" />

          <div className="space-y-5 text-foreground text-base sm:text-lg leading-relaxed" style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.25rem" }}>
            <p>❤️ My love,</p>
            <p>
              I just wanted to remind you how much you mean to me. Every day with you feels warmer, brighter, and a little more magical.
            </p>
            <p>
              Thank you for the laughs, the late nights, and the quiet moments in between. No matter where life takes us, you are my favourite place to return to.
            </p>
            <p>I'm so grateful for you. Always.</p>
            <p className="font-bold">I love you so much 💕</p>
          </div>

          {/* Ribbon decoration */}
          <div className="flex justify-center mt-6 text-4xl">🎀</div>
        </div>
      </div>

      {/* Click Me Button */}
      <button
        onClick={() => navigate("/flowers-for-love")}
        className="fixed bottom-6 right-6 z-50 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm shadow-xl hover:scale-110 transition-transform animate-pulse-heart"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Click Me! 💕
      </button>
    </div>
  );
};

export default WordsFromHeart;
