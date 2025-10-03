import { TweetCard } from "@/components/tweet-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

export default function Following() {
  const followedUsers = [
    {
      name: "Vitalik Buterin",
      handle: "VitalikButerin",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik",
    },
    {
      name: "Anatoly Yakovenko",
      handle: "aeyakovenko",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anatoly",
    },
  ];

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
        <h1 className="text-2xl font-semibold mb-1">Following</h1>
        <p className="text-muted-foreground">
          Saved tweets from people you follow
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Following ({followedUsers.length})</h2>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              className="pl-9"
              data-testid="input-search-users"
            />
          </div>
          <div className="space-y-2">
            {followedUsers.map((user) => (
              <Card key={user.handle} className="p-3 hover-elevate active-elevate-2">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground">@{user.handle}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid={`button-unfollow-${user.handle}`}
                  >
                    Following
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <Button variant="outline" className="w-full" data-testid="button-find-users">
            <UserPlus className="h-4 w-4 mr-2" />
            Find Users
          </Button>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold">Activity Feed</h2>
          {mockTweets.map((tweet) => (
            <TweetCard key={tweet.id} {...tweet} />
          ))}
        </div>
      </div>
    </div>
  );
}
