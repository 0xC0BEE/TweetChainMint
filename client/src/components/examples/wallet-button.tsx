import { WalletButton } from "../wallet-button";
import { useState } from "react";

export default function WalletButtonExample() {
  const [isConnected, setIsConnected] = useState(false);

  return (
    <div className="p-8 bg-background space-y-4">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Disconnected state:</p>
        <WalletButton
          isConnected={false}
          onConnect={() => setIsConnected(true)}
        />
      </div>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Connected state:</p>
        <WalletButton
          isConnected={true}
          address="7xK9YvN2kGvKqZJc8qY2nH3tP7wR4mL6xS9vB1cN5KJp"
          balance="2.5"
          onConnect={() => console.log("Connect")}
          onDisconnect={() => setIsConnected(false)}
        />
      </div>
    </div>
  );
}
