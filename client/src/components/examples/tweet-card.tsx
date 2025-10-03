import { TweetCard } from "../tweet-card";

export default function TweetCardExample() {
  return (
    <div className="p-8 bg-background space-y-4 max-w-2xl">
      <TweetCard
        id="1"
        author="Vitalik Buterin"
        authorHandle="VitalikButerin"
        authorAvatar="https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik"
        content="The future of blockchain is not just about decentralization, it's about building systems that are actually useful and accessible to everyone."
        timestamp="2h ago"
        txHash="5KJp4XK9YvN2kGvKqZJc8qY2nH3tP7wR4mL6xS9vB1cN"
        solAmount="0.00025"
      />
      <TweetCard
        id="2"
        author="Anatoly Yakovenko"
        authorHandle="aeyakovenko"
        authorAvatar="https://api.dicebear.com/7.x/avataaars/svg?seed=anatoly"
        content="Solana is designed to scale without compromising on decentralization. That's the whole point."
        timestamp="5h ago"
        txHash="3pT7wR4mL6xS9vB1cN5KJp4XK9YvN2kGvKqZJc8qY2nH"
        isNFT={true}
        solAmount="0.00025"
      />
    </div>
  );
}
