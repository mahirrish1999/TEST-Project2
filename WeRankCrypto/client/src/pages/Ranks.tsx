import CoinCard from "@/components/CoinCard";
import SearchBar from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Star, DollarSign } from "lucide-react";
import { useState } from "react";

//todo: remove mock functionality
const mockCoins = [
  {
    id: "btc",
    name: "Bitcoin",
    symbol: "BTC",
    image: "",
    rating: 4.5,
    totalRatings: 25840,
    price: 65432,
    priceChange24h: 2.34,
    marketCap: 1280000000000,
    topComment: "The king of crypto. Solid store of value with proven track record."
  },
  {
    id: "eth",
    name: "Ethereum",
    symbol: "ETH",
    image: "",
    rating: 4.7,
    totalRatings: 18920,
    price: 3210,
    priceChange24h: -1.25,
    marketCap: 385000000000,
    topComment: "Revolutionary smart contract platform. The future of DeFi."
  },
  {
    id: "sol",
    name: "Solana",
    symbol: "SOL",
    image: "",
    rating: 4.3,
    totalRatings: 12340,
    price: 145,
    priceChange24h: 5.67,
    marketCap: 65000000000,
    topComment: "Blazing fast and cheap transactions. Great for NFTs and gaming."
  },
  {
    id: "bnb",
    name: "BNB",
    symbol: "BNB",
    image: "",
    rating: 4.1,
    totalRatings: 9820,
    price: 312,
    priceChange24h: 1.89,
    marketCap: 48000000000,
    topComment: "Binance ecosystem token. Strong utility and use cases."
  },
  {
    id: "ada",
    name: "Cardano",
    symbol: "ADA",
    image: "",
    rating: 3.9,
    totalRatings: 8650,
    price: 0.45,
    priceChange24h: -2.15,
    marketCap: 15800000000,
    topComment: "Academic approach to blockchain. Slow but steady development."
  },
  {
    id: "xrp",
    name: "Ripple",
    symbol: "XRP",
    image: "",
    rating: 3.7,
    totalRatings: 7420,
    price: 0.58,
    priceChange24h: 3.42,
    marketCap: 31200000000,
    topComment: "Cross-border payment solution. Institutional adoption growing."
  }
];

type FilterType = "all" | "top-rated" | "gainers" | "losers";

export default function Ranks() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filters: { type: FilterType; label: string; icon: any }[] = [
    { type: "all", label: "All Coins", icon: DollarSign },
    { type: "top-rated", label: "Top Rated", icon: Star },
    { type: "gainers", label: "Top Gainers", icon: TrendingUp },
    { type: "losers", label: "Top Losers", icon: TrendingDown },
  ];

  const getFilteredCoins = () => {
    let filtered = [...mockCoins];

    if (activeFilter === "top-rated") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (activeFilter === "gainers") {
      filtered.sort((a, b) => b.priceChange24h - a.priceChange24h);
    } else if (activeFilter === "losers") {
      filtered.sort((a, b) => a.priceChange24h - b.priceChange24h);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        coin => 
          coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-display font-bold mb-2">Cryptocurrency Rankings</h1>
        <p className="text-muted-foreground">
          Community-driven ratings and reviews for cryptocurrencies
        </p>
      </div>

      <div className="space-y-4">
        <SearchBar 
          placeholder="Search coins by name or symbol..." 
          onSearch={setSearchQuery}
        />

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter.type}
              variant={activeFilter === filter.type ? "default" : "outline"}
              onClick={() => setActiveFilter(filter.type)}
              className="gap-2"
              data-testid={`button-filter-${filter.type}`}
            >
              <filter.icon className="h-4 w-4" />
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {getFilteredCoins().map((coin) => (
          <CoinCard key={coin.id} {...coin} />
        ))}
      </div>

      {getFilteredCoins().length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No coins found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
