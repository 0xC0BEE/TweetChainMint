import { WalletModal } from "../wallet-modal";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function WalletModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Wallet Modal</Button>
      <WalletModal
        open={open}
        onOpenChange={setOpen}
        onSelectWallet={(wallet) => console.log("Selected:", wallet)}
      />
    </div>
  );
}
