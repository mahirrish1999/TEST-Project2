import HeroSection from "@/components/HeroSection";
import CoinCard from "@/components/CoinCard";
import ForumPost from "@/components/ForumPost";
import { Card } from "@/components/ui/card";
import { TrendingUp, MessageSquare } from "lucide-react";

//todo: remove mock functionality
const mockTrendingCoins = [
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
  }
];

const mockRecentPosts = [
  {
    id: "post1",
    author: "CryptoEnthusiast",
    authorInitials: "CE",
    title: "Is Ethereum still a good investment in 2025?",
    content: "With all the new L2 solutions and competing chains, I'm wondering if ETH is still worth holding long-term.",
    tags: ["ethereum", "investment"],
    upvotes: 142,
    commentCount: 37,
    timestamp: "2 hours ago"
  },
  {
    id: "post2",
    author: "BlockchainDev",
    authorInitials: "BD",
    title: "My experience building on Solana vs Ethereum",
    content: "After working on both ecosystems, here's my honest comparison of the developer experience and tools.",
    tags: ["development", "solana"],
    upvotes: 89,
    commentCount: 24,
    timestamp: "5 hours ago"
  }
];

export default function Home() {
  return (
    <div className="space-y-12">
      <HeroSection />

      <section>
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="text-3xl font-display font-bold">Trending Rankings</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockTrendingCoins.map((coin) => (
            <CoinCard key={coin.id} {...coin} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <MessageSquare className="h-6 w-6 text-primary" />
          <h2 className="text-3xl font-display font-bold">Popular Discussions</h2>
        </div>
        <div className="space-y-4 max-w-4xl">
          {mockRecentPosts.map((post) => (
            <ForumPost key={post.id} {...post} />
          ))}
        </div>
      </section>

      <section>
        <Card className="p-8 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-display font-bold mb-4">
              Join the Community
            </h3>
            <p className="text-muted-foreground mb-6">
              Share your insights, rate cryptocurrencies, and help others make informed decisions.
              Your voice matters in building the most comprehensive crypto ranking platform.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
