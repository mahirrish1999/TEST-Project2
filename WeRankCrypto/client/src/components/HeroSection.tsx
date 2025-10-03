import { Button } from "@/components/ui/button";
import { Search, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Crypto_network_hero_background_f3b533a5.png";

export default function HeroSection() {
  return (
    <div className="relative h-96 overflow-hidden rounded-2xl">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-purple-800/60 to-transparent" />
      
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
          Community-Powered Crypto Rankings
        </h1>
        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mb-8">
          Rate and discover cryptocurrencies based on real user reviews, not just market cap
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg" 
            className="backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/20 text-white"
            data-testid="button-explore"
          >
            <TrendingUp className="mr-2 h-5 w-5" />
            Explore Rankings
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/30 text-white"
            data-testid="button-search"
          >
            <Search className="mr-2 h-5 w-5" />
            Search Coins
          </Button>
        </div>
      </div>
    </div>
  );
}
