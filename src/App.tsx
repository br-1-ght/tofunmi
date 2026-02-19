import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Celebration from "./pages/Celebration";
import ForeverTogether from "./pages/ForeverTogether";
import WordsFromHeart from "./pages/WordsFromHeart";
import FlowersForLove from "./pages/FlowersForLove";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/celebration" element={<Celebration />} />
          <Route path="/forever-together" element={<ForeverTogether />} />
          <Route path="/words-from-heart" element={<WordsFromHeart />} />
          <Route path="/flowers-for-love" element={<FlowersForLove />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
