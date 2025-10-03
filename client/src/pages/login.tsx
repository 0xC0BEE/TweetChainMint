import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wallet, Twitter, Shield, Clock, Sparkles } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex lg:w-3/5 bg-gradient-to-br from-primary/20 via-chart-2/10 to-background relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5Q0EzQUYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6TTI2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00ek00NiAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="relative z-10 max-w-lg">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                <Wallet className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">TweetChain</h1>
                <p className="text-muted-foreground">On Solana Blockchain</p>
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Save Tweets Forever on Solana
            </h2>
            <p className="text-lg text-muted-foreground">
              Preserve important tweets permanently on the blockchain, set smart reminders, and mint NFTs.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2 mt-1">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Blockchain Permanence</h3>
                <p className="text-sm text-muted-foreground">
                  Your tweets are stored forever on Solana with cryptographic proof
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-chart-2/10 p-2 mt-1">
                <Sparkles className="h-5 w-5 text-chart-2" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">NFT Minting</h3>
                <p className="text-sm text-muted-foreground">
                  Turn special tweets into unique NFTs you can own and trade
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-chart-3/10 p-2 mt-1">
                <Clock className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Smart Reminders</h3>
                <p className="text-sm text-muted-foreground">
                  Set reminders with natural language like "remind me in 3 days"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="lg:hidden mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                  <Wallet className="h-6 w-6 text-primary-foreground" />
                </div>
                <h1 className="text-2xl font-bold">TweetChain</h1>
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
            <p className="text-muted-foreground">
              Sign in with Twitter to continue
            </p>
          </div>

          <div className="space-y-4">
            <Button
              className="w-full h-12 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white"
              data-testid="button-login-twitter"
            >
              <Twitter className="h-5 w-5 mr-2" />
              Continue with Twitter
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Then connect wallet
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full h-12"
              data-testid="button-connect-wallet-login"
            >
              <Wallet className="h-5 w-5 mr-2" />
              Connect Solana Wallet
            </Button>
          </div>

          <p className="mt-6 text-xs text-center text-muted-foreground">
            By continuing, you agree to save tweets on Solana blockchain.
            Transaction fees apply (~0.00025 SOL per save).
          </p>
        </Card>
      </div>
    </div>
  );
}
