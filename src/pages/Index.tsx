import FloatingHearts from "@/components/FloatingHearts";
import ValentineCard from "@/components/ValentineCard";

const Index = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <FloatingHearts />
      <div className="relative z-10">
        <ValentineCard />
      </div>
    </div>
  );
};

export default Index;
