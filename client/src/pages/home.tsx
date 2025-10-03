import { Bookmark, Clock, Coins } from "lucide-react";
import { StatsCard } from "@/components/stats-card";
import { TweetCard } from "@/components/tweet-card";
import { SaveTweetForm } from "@/components/save-tweet-form";

export default function Home() {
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
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Dashboard</h1>
        <p className="text-muted-foreground">
          Your blockchain activity at a glance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          title="Total Saved Tweets"
          value="156"
          description="Last 30 days"
          icon={Bookmark}
          trend={{ value: "12", isPositive: true }}
        />
        <StatsCard
          title="Active Reminders"
          value="8"
          description="Scheduled"
          icon={Clock}
        />
        <StatsCard
          title="SOL Spent"
          value="0.039"
          description="All time"
          icon={Coins}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          {mockTweets.map((tweet) => (
            <TweetCard key={tweet.id} {...tweet} />
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <SaveTweetForm />
        </div>
      </div>
    </div>
  );
}
