import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const ValentineCard = () => {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [hasMovedNo, setHasMovedNo] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  const moveNoButton = useCallback(() => {
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;
    const x = Math.random() * maxX - maxX / 2;
    const y = Math.random() * maxY - maxY / 2;
    setNoPos({ x, y });
    setHasMovedNo(true);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8 px-4 max-w-lg w-full">
      {/* Envelope / Card */}
      <div className="bg-card rounded-2xl shadow-2xl p-6 sm:p-10 w-full text-center border-2 border-primary/20 animate-sway relative overflow-hidden">
        {/* Decorative corners */}
        <div className="absolute top-2 left-2 text-xl opacity-60">💗</div>
        <div className="absolute top-2 right-2 text-xl opacity-60">💗</div>
        <div className="absolute bottom-2 left-2 text-xl opacity-60">💗</div>
        <div className="absolute bottom-2 right-2 text-xl opacity-60">💗</div>

        <div className="text-5xl sm:text-7xl mb-4 animate-pulse-heart">💌</div>

        <h1
          className="text-3xl sm:text-5xl font-bold text-primary mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Hey Tofunmi! 🥺
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground mb-2">
          I have a very important question...
        </p>

        <h2
          className="text-2xl sm:text-4xl font-bold text-foreground my-4 sm:my-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Do you love me too? 💘
        </h2>

        <p className="text-sm text-muted-foreground italic">
          (Choose wisely... one option might be tricky 😏)
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-6 items-center relative">
        <button
          onClick={() => navigate("/celebration")}
          className="px-8 sm:px-10 py-3 sm:py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg sm:text-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 active:scale-95"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Yes! 💖
        </button>

        <button
          ref={noBtnRef}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          className="px-8 sm:px-10 py-3 sm:py-4 rounded-full bg-muted text-muted-foreground font-bold text-lg sm:text-xl shadow-md transition-all duration-300"
          style={{
            transform: hasMovedNo
              ? `translate(${noPos.x}px, ${noPos.y}px)`
              : undefined,
            position: hasMovedNo ? "fixed" : "relative",
            top: hasMovedNo ? "50%" : undefined,
            left: hasMovedNo ? "50%" : undefined,
            zIndex: 50,
            fontFamily: "'Playfair Display', serif",
          }}
        >
          No 💔
        </button>
      </div>

      {hasMovedNo && (
        <p className="text-sm text-muted-foreground animate-fade-in">
          Haha nice try! That button doesn't want to be clicked 😂
        </p>
      )}
    </div>
  );
};

export default ValentineCard;
