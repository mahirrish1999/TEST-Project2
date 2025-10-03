import ForumPost from "@/components/ForumPost";
import SearchBar from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, TrendingUp, Clock, Star } from "lucide-react";
import { useState } from "react";

//todo: remove mock functionality
const mockPosts = [
  {
    id: "post1",
    author: "CryptoEnthusiast",
    authorInitials: "CE",
    title: "Is Ethereum still a good investment in 2025?",
    content: "With all the new L2 solutions and competing chains, I'm wondering if ETH is still worth holding long-term. What are your thoughts on the current state of Ethereum and its ecosystem?",
    tags: ["ethereum", "investment", "discussion"],
    upvotes: 142,
    commentCount: 37,
    timestamp: "2 hours ago"
  },
  {
    id: "post2",
    author: "BlockchainDev",
    authorInitials: "BD",
    title: "My experience building on Solana vs Ethereum",
    content: "After working on both ecosystems for the past year, here's my honest comparison of the developer experience, tools, community support, and performance considerations.",
    tags: ["development", "solana", "ethereum"],
    upvotes: 89,
    commentCount: 24,
    timestamp: "5 hours ago"
  },
  {
    id: "post3",
    author: "DeFiMaxi",
    authorInitials: "DM",
    title: "Best DeFi protocols for passive income in 2025",
    content: "Looking for recommendations on reliable DeFi protocols for earning passive income. Share your experiences with staking, yield farming, and liquidity provision.",
    tags: ["defi", "yield", "staking"],
    upvotes: 67,
    commentCount: 18,
    timestamp: "8 hours ago"
  },
  {
    id: "post4",
    author: "SecurityFirst",
    authorInitials: "SF",
    title: "Hardware wallet comparison: Ledger vs Trezor",
    content: "Detailed comparison of the latest hardware wallets. Security features, supported coins, ease of use, and overall value for money.",
    tags: ["security", "wallets", "hardware"],
    upvotes: 54,
    commentCount: 15,
    timestamp: "12 hours ago"
  }
];

const topicTags = [
  "All Topics",
  "Bitcoin",
  "Ethereum",
  "DeFi",
  "NFTs",
  "Trading",
  "Security",
  "Development"
];

type SortType = "trending" | "recent" | "top";

export default function Forum() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [sortBy, setSortBy] = useState<SortType>("trending");

  const getSortedPosts = () => {
    let posts = [...mockPosts];
    
    if (sortBy === "top") {
      posts.sort((a, b) => b.upvotes - a.upvotes);
    }
    
    if (searchQuery) {
      posts = posts.filter(
        post => 
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return posts;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Community Forum</h1>
          <p className="text-muted-foreground">
            Discuss crypto trends, share insights, and connect with the community
          </p>
        </div>
        <Button className="gap-2" data-testid="button-new-post">
          <PlusCircle className="h-5 w-5" />
          New Post
        </Button>
      </div>

      <div className="space-y-4">
        <SearchBar 
          placeholder="Search discussions..." 
          onSearch={setSearchQuery}
        />

        <div className="flex flex-wrap gap-2">
          {topicTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTopic === tag ? "default" : "outline"}
              className="cursor-pointer hover-elevate"
              onClick={() => setSelectedTopic(tag)}
              data-testid={`badge-topic-${tag.toLowerCase().replace(' ', '-')}`}
            >
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          <Button
            variant={sortBy === "trending" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("trending")}
            className="gap-2"
            data-testid="button-sort-trending"
          >
            <TrendingUp className="h-4 w-4" />
            Trending
          </Button>
          <Button
            variant={sortBy === "recent" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("recent")}
            className="gap-2"
            data-testid="button-sort-recent"
          >
            <Clock className="h-4 w-4" />
            Recent
          </Button>
          <Button
            variant={sortBy === "top" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("top")}
            className="gap-2"
            data-testid="button-sort-top"
          >
            <Star className="h-4 w-4" />
            Top
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {getSortedPosts().map((post) => (
          <ForumPost key={post.id} {...post} />
        ))}
      </div>

      {getSortedPosts().length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No posts found matching your search</p>
        </div>
      )}
    </div>
  );
}
