import WikiArticle from "@/components/WikiArticle";
import SearchBar from "@/components/SearchBar";
import { Badge } from "@/components/ui/badge";
import { Book } from "lucide-react";
import { useState } from "react";

//todo: remove mock functionality
const mockArticles = [
  {
    id: "what-is-blockchain",
    title: "What is Blockchain Technology?",
    excerpt: "Learn the fundamentals of blockchain technology, how it works, and why it's revolutionizing digital transactions and trust systems.",
    category: "Fundamentals",
    difficulty: "Beginner" as const,
    readTime: 5
  },
  {
    id: "what-is-cryptocurrency",
    title: "Introduction to Cryptocurrency",
    excerpt: "Understand what cryptocurrencies are, how they differ from traditional money, and the basic principles behind digital currencies.",
    category: "Fundamentals",
    difficulty: "Beginner" as const,
    readTime: 6
  },
  {
    id: "defi-explained",
    title: "Understanding Decentralized Finance (DeFi)",
    excerpt: "Explore the world of DeFi, including lending protocols, liquidity pools, and how traditional finance is being disrupted by blockchain technology.",
    category: "DeFi",
    difficulty: "Intermediate" as const,
    readTime: 8
  },
  {
    id: "nft-guide",
    title: "Complete Guide to NFTs",
    excerpt: "Everything you need to know about Non-Fungible Tokens, from creation to trading, and their impact on art, gaming, and digital ownership.",
    category: "NFTs",
    difficulty: "Beginner" as const,
    readTime: 7
  },
  {
    id: "smart-contracts",
    title: "Advanced Smart Contract Patterns",
    excerpt: "Deep dive into advanced smart contract design patterns, security considerations, and optimization techniques for Ethereum development.",
    category: "Development",
    difficulty: "Advanced" as const,
    readTime: 12
  },
  {
    id: "crypto-security",
    title: "Cryptocurrency Security Best Practices",
    excerpt: "Essential security practices for protecting your crypto assets, including wallet management, private key security, and common scam awareness.",
    category: "Security",
    difficulty: "Intermediate" as const,
    readTime: 9
  },
  {
    id: "layer-2-solutions",
    title: "Understanding Layer 2 Scaling Solutions",
    excerpt: "Explore Ethereum's Layer 2 solutions including Optimistic Rollups, ZK-Rollups, and how they improve scalability and reduce transaction costs.",
    category: "Technology",
    difficulty: "Advanced" as const,
    readTime: 11
  },
  {
    id: "dao-basics",
    title: "Decentralized Autonomous Organizations (DAOs)",
    excerpt: "Learn about DAOs, how they work, governance models, and their role in the future of decentralized decision-making.",
    category: "Governance",
    difficulty: "Intermediate" as const,
    readTime: 8
  }
];

const categories = ["All", "Fundamentals", "DeFi", "NFTs", "Development", "Security", "Technology", "Governance"];
const difficulties = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function Wiki() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels");

  const getFilteredArticles = () => {
    let articles = [...mockArticles];

    if (selectedCategory !== "All") {
      articles = articles.filter(a => a.category === selectedCategory);
    }

    if (selectedDifficulty !== "All Levels") {
      articles = articles.filter(a => a.difficulty === selectedDifficulty);
    }

    if (searchQuery) {
      articles = articles.filter(
        article => 
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return articles;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Book className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Crypto Wiki</h1>
          <p className="text-muted-foreground">
            Comprehensive knowledge base for cryptocurrency and blockchain technology
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <SearchBar 
          placeholder="Search articles and guides..." 
          onSearch={setSearchQuery}
        />

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium mb-2">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`badge-category-${category.toLowerCase()}`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Difficulty</p>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((difficulty) => (
                <Badge
                  key={difficulty}
                  variant={selectedDifficulty === difficulty ? "default" : "outline"}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setSelectedDifficulty(difficulty)}
                  data-testid={`badge-difficulty-${difficulty.toLowerCase().replace(' ', '-')}`}
                >
                  {difficulty}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {getFilteredArticles().map((article) => (
          <WikiArticle key={article.id} {...article} />
        ))}
      </div>

      {getFilteredArticles().length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No articles found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
