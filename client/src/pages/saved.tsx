import { TweetCard } from "@/components/tweet-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function Saved() {
  const [filter, setFilter] = useState<"all" | "nft">("all");

  const mockTweets = [
    {
      id: "1",
      author: "Vitalik Buterin",
      authorHandle: "VitalikButerin",
      authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik",
      content: "The future of blockchain is not just about decentralization, it's about building systems that are actually useful and accessible to everyone.",
      timestamp: "2h ago",
      txHash: "5KJp4XK9YvN2kGvKqZJc8qY2nH3tP7wR4mL6xS9vB1cN",
      solAmount: "0.00025",
    },
    {
      id: "2",
      author: "Anatoly Yakovenko",
      authorHandle: "aeyakovenko",
      authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anatoly",
      content: "Solana is designed to scale without compromising on decentralization. That's the whole point.",
      timestamp: "5h ago",
      txHash: "3pT7wR4mL6xS9vB1cN5KJp4XK9YvN2kGvKqZJc8qY2nH",
      isNFT: true,
      solAmount: "0.00025",
    },
    {
      id: "3",
      author: "Balaji",
      authorHandle: "balajis",
      authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=balaji",
      content: "The network state is the next frontier. A highly aligned online community with a capacity for collective action.",
      timestamp: "1d ago",
      txHash: "2nH3tP7wR4mL6xS9vB1cN5KJp4XK9YvN2kGvKqZJc8qY",
      solAmount: "0.00025",
    },
    {
      id: "4",
      author: "Raj Gokal",
      authorHandle: "rajgokal",
      authorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=raj",
      content: "Web3 is about ownership. NFTs are just the beginning.",
      timestamp: "2d ago",
      txHash: "9vB1cN5KJp4XK9YvN2kGvKqZJc8qY2nH3tP7wR4mL6xS",
      isNFT: true,
      solAmount: "0.00025",
    },
  ];

  const filteredTweets = filter === "nft" ? mockTweets.filter(t => t.isNFT) : mockTweets;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Saved Tweets</h1>
        <p className="text-muted-foreground">
          Your permanent blockchain collection
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by author..."
            className="pl-9"
            data-testid="input-search-tweets"
          />
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant={filter === "all" ? "default" : "outline"}
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => setFilter("all")}
            data-testid="badge-filter-all"
          >
            All
          </Badge>
          <Badge
            variant={filter === "nft" ? "default" : "outline"}
            className="cursor-pointer hover-elevate active-elevate-2"
            onClick={() => setFilter("nft")}
            data-testid="badge-filter-nft"
          >
            NFTs Only
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {filteredTweets.map((tweet) => (
          <TweetCard key={tweet.id} {...tweet} />
        ))}
      </div>
    </div>
  );
}
