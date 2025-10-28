import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Wallet } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/">
          <a className="flex items-center gap-2 text-xl font-bold" data-testid="link-home">
            <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary text-primary-foreground">
              FB
            </div>
            <span>FarBet</span>
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/markets">
            <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-markets">
              Markets
            </a>
          </Link>
          <Link href="/my-bets">
            <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-my-bets">
              My Bets
            </a>
          </Link>
          <Link href="/how-it-works">
            <a className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="link-how-it-works">
              How It Works
            </a>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="default" data-testid="button-connect-wallet">
            <Wallet className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Connect Wallet</span>
            <span className="sm:hidden">Connect</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
