import { ExternalLink, Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface TweetCardProps {
  id: string;
  author: string;
  authorHandle: string;
  authorAvatar?: string;
  content: string;
  timestamp: string;
  txHash: string;
  isNFT?: boolean;
  solAmount?: string;
}

export function TweetCard({
  id,
  author,
  authorHandle,
  authorAvatar,
  content,
  timestamp,
  txHash,
  isNFT = false,
  solAmount,
}: TweetCardProps) {
  const [copied, setCopied] = useState(false);

  const copyTxHash = () => {
    navigator.clipboard.writeText(txHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncatedHash = `${txHash.slice(0, 8)}...${txHash.slice(-8)}`;

  return (
    <Card className="p-4 hover-elevate active-elevate-2" data-testid={`card-tweet-${id}`}>
      <div className="flex items-start gap-3">
        <Avatar className="h-10 w-10">
          <AvatarImage src={authorAvatar} alt={author} />
          <AvatarFallback>{author[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold">{author}</span>
            <span className="text-sm text-muted-foreground">@{authorHandle}</span>
            <span className="text-sm text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">{timestamp}</span>
            {isNFT && (
              <Badge variant="secondary" className="ml-auto">
                NFT
              </Badge>
            )}
          </div>
          <p className="text-sm leading-relaxed mb-3">{content}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
              <span className="truncate">{truncatedHash}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={copyTxHash}
                data-testid={`button-copy-${id}`}
              >
                {copied ? (
                  <Check className="h-3 w-3 text-chart-2" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 text-xs"
              asChild
              data-testid={`button-explorer-${id}`}
            >
              <a
                href={`https://explorer.solana.com/tx/${txHash}?cluster=devnet`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Explorer
              </a>
            </Button>
            {solAmount && (
              <span className="text-xs text-muted-foreground ml-auto">
                {solAmount} SOL
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
