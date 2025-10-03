import ForumPost from '../ForumPost';

export default function ForumPostExample() {
  return (
    <div className="space-y-4 max-w-3xl">
      <ForumPost
        id="post1"
        author="CryptoEnthusiast"
        authorInitials="CE"
        title="Is Ethereum still a good investment in 2025?"
        content="With all the new L2 solutions and competing chains, I'm wondering if ETH is still worth holding long-term. What are your thoughts on the current state of Ethereum?"
        tags={["ethereum", "investment", "discussion"]}
        upvotes={142}
        commentCount={37}
        timestamp="2 hours ago"
      />
      <ForumPost
        id="post2"
        author="BlockchainDev"
        authorInitials="BD"
        title="My experience building on Solana vs Ethereum"
        content="After working on both ecosystems, here's my honest comparison of the developer experience, tools, and community support..."
        tags={["development", "solana", "ethereum"]}
        upvotes={89}
        commentCount={24}
        timestamp="5 hours ago"
      />
    </div>
  );
}
