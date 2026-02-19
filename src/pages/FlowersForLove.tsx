import FloatingHearts from "@/components/FloatingHearts";
import flowerBouquet from "@/assets/flower-bouquet.png";

const punNotes = [
  { text: "I think about you every daisy 🌼", pos: "top-[20%] left-[5%]", rotate: "-rotate-3" },
  { text: "My heart rose when I saw you 🌹", pos: "top-[15%] right-[5%]", rotate: "rotate-2" },
  { text: "I love you bunches 💐", pos: "bottom-[20%] left-[5%]", rotate: "rotate-1" },
  { text: "I will never leaf you 🍃", pos: "bottom-[15%] right-[5%]", rotate: "-rotate-2" },
];

const FlowersForLove = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[hsl(340,70%,45%)]">
      <FloatingHearts />
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-10">
        <h1
          className="text-4xl sm:text-6xl font-bold text-primary-foreground text-center mb-10 drop-shadow-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          FLOWERS FOR MY LOVE
        </h1>

        <div className="relative flex items-center justify-center min-h-[60vh]">
          {/* Flower Bouquet */}
          <img
            src={flowerBouquet}
            alt="Beautiful flower bouquet"
            className="w-64 sm:w-80 lg:w-96 drop-shadow-2xl animate-sway"
          />

          {/* Pun Notes */}
          {punNotes.map((note, i) => (
            <div
              key={i}
              className={`absolute ${note.pos} ${note.rotate} hidden sm:block`}
            >
              <div className="relative bg-[hsl(40,60%,96%)] rounded-lg shadow-lg p-4 max-w-[180px]">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-[hsl(340,40%,85%)] rounded-sm opacity-70" />
                <p
                  className="text-sm text-foreground font-semibold text-center"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  {note.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile pun notes */}
        <div className="flex flex-wrap gap-3 justify-center mt-6 sm:hidden">
          {punNotes.map((note, i) => (
            <div key={i} className="bg-[hsl(40,60%,96%)] rounded-lg shadow-lg p-3 max-w-[160px]">
              <p className="text-sm text-foreground font-semibold text-center" style={{ fontFamily: "'Dancing Script', cursive" }}>
                {note.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlowersForLove;
