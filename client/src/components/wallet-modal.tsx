import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

interface WalletModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectWallet?: (wallet: string) => void;
}

const wallets = [
  {
    name: "Phantom",
    description: "A friendly wallet for Solana",
    icon: "👻",
  },
  {
    name: "Solflare",
    description: "Non-custodial Solana wallet",
    icon: "☀️",
  },
  {
    name: "Backpack",
    description: "A home for your xNFTs",
    icon: "🎒",
  },
];

export function WalletModal({ open, onOpenChange, onSelectWallet }: WalletModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>
            Choose a wallet to connect to TweetChain
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 mt-4">
          {wallets.map((wallet) => (
            <Button
              key={wallet.name}
              variant="outline"
              className="w-full justify-start h-auto p-4 hover-elevate"
              onClick={() => {
                onSelectWallet?.(wallet.name);
                console.log("Selected wallet:", wallet.name);
              }}
              data-testid={`button-wallet-${wallet.name.toLowerCase()}`}
            >
              <div className="flex items-center gap-3 w-full">
                <span className="text-2xl">{wallet.icon}</span>
                <div className="flex-1 text-left">
                  <p className="font-medium">{wallet.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {wallet.description}
                  </p>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
