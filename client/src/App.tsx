import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { WalletButton } from "@/components/wallet-button";
import { WalletModal } from "@/components/wallet-modal";
import { useState } from "react";
import Home from "@/pages/home";
import Saved from "@/pages/saved";
import Reminders from "@/pages/reminders";
import Following from "@/pages/following";
import Login from "@/pages/login";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/" component={Home} />
      <Route path="/saved" component={Saved} />
      <Route path="/reminders" component={Reminders} />
      <Route path="/following" component={Following} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AuthenticatedApp() {
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center justify-between p-4 border-b sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-2">
              <WalletButton
                isConnected={isWalletConnected}
                address={isWalletConnected ? "7xK9YvN2kGvKqZJc8qY2nH3tP7wR4mL6xS9vB1cN5KJp" : undefined}
                balance="2.5"
                onConnect={() => setWalletModalOpen(true)}
                onDisconnect={() => setIsWalletConnected(false)}
              />
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 overflow-auto p-8">
            <Router />
          </main>
        </div>
      </div>
      <WalletModal
        open={walletModalOpen}
        onOpenChange={setWalletModalOpen}
        onSelectWallet={(wallet) => {
          console.log("Selected wallet:", wallet);
          setIsWalletConnected(true);
          setWalletModalOpen(false);
        }}
      />
    </SidebarProvider>
  );
}

export default function App() {
  const isAuthenticated = true;

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          {isAuthenticated ? <AuthenticatedApp /> : <Login />}
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
