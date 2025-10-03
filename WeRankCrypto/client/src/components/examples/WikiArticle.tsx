import WikiArticle from '../WikiArticle';

export default function WikiArticleExample() {
  return (
    <div className="space-y-4 max-w-2xl">
      <WikiArticle
        id="what-is-blockchain"
        title="What is Blockchain Technology?"
        excerpt="Learn the fundamentals of blockchain technology, how it works, and why it's revolutionizing digital transactions and trust systems."
        category="Fundamentals"
        difficulty="Beginner"
        readTime={5}
      />
      <WikiArticle
        id="defi-explained"
        title="Understanding Decentralized Finance (DeFi)"
        excerpt="Explore the world of DeFi, including lending protocols, liquidity pools, and how traditional finance is being disrupted."
        category="DeFi"
        difficulty="Intermediate"
        readTime={8}
      />
      <WikiArticle
        id="smart-contracts"
        title="Advanced Smart Contract Patterns"
        excerpt="Deep dive into advanced smart contract design patterns, security considerations, and optimization techniques for Ethereum development."
        category="Development"
        difficulty="Advanced"
        readTime={12}
      />
    </div>
  );
}
