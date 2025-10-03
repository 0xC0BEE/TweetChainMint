import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Link2, Sparkles } from "lucide-react";

interface SaveTweetFormProps {
  onSave?: (url: string, mintAsNFT: boolean) => void;
}

export function SaveTweetForm({ onSave }: SaveTweetFormProps) {
  const [url, setUrl] = useState("");
  const [mintAsNFT, setMintAsNFT] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave?.(url, mintAsNFT);
    console.log("Saving tweet:", { url, mintAsNFT });
  };

  return (
    <Card className="p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="tweet-url">Tweet URL</Label>
          <div className="relative">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="tweet-url"
              type="url"
              placeholder="https://twitter.com/username/status/..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="pl-9"
              data-testid="input-tweet-url"
            />
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="mint-nft"
            checked={mintAsNFT}
            onCheckedChange={(checked) => setMintAsNFT(checked === true)}
            data-testid="checkbox-mint-nft"
          />
          <Label
            htmlFor="mint-nft"
            className="text-sm font-normal cursor-pointer flex items-center gap-1"
          >
            <Sparkles className="h-3 w-3 text-primary" />
            Mint as NFT
          </Label>
        </div>
        <Button type="submit" className="w-full" data-testid="button-save-tweet">
          Save to Blockchain
        </Button>
      </form>
    </Card>
  );
}
