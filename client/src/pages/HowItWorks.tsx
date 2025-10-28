import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  TrendingUp,
  Wallet,
  CheckCircle,
  Clock,
  Shield,
  DollarSign,
} from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: TrendingUp,
      title: "Browse Markets",
      description:
        "Explore prediction markets about Farcaster user activity. Markets include daily cast counts, 24-hour like thresholds, and other engagement metrics.",
    },
    {
      icon: Wallet,
      title: "Connect Your Wallet",
      description:
        "Connect your Farcaster wallet to place bets. No deposits needed - bet directly from your wallet balance.",
    },
    {
      icon: DollarSign,
      title: "Place Your Bet",
      description:
        "Choose YES or NO and enter your bet amount. A $0.20 base fee is charged per bet and sent to the platform wallet.",
    },
    {
      icon: Clock,
      title: "Wait for Resolution",
      description:
        "Markets automatically resolve after 24 hours based on verified Farcaster API data. No manual intervention needed.",
    },
    {
      icon: CheckCircle,
      title: "Collect Winnings",
      description:
        "If you win, withdraw your earnings to your Farcaster wallet. A 1.5% fee is deducted from winnings.",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Transparent & Secure",
      description:
        "All bets are secured by smart contracts. Market outcomes are verified using official Farcaster API data.",
    },
    {
      icon: DollarSign,
      title: "Simple Fees",
      description:
        "$0.20 flat fee per bet, plus 1.5% on withdrawals. No hidden charges or complex fee structures.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Data",
      description:
        "Live updates on cast counts, like counts, and other metrics. See current values and make informed predictions.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Learn how to predict and win on Farcaster activity
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
              {steps.map((step, index) => (
                <Card key={index} className="p-6">
                  <div className="flex gap-6">
                    <div className="shrink-0">
                      <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                        <step.icon className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono text-muted-foreground">
                          Step {index + 1}
                        </span>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
              <p className="text-muted-foreground text-lg">
                Why choose FarBet for your predictions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <Card className="p-8 md:p-12 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Connect your Farcaster wallet and start making predictions on user activity
              </p>
              <Link href="/markets">
                <Button size="lg" data-testid="button-browse-markets">
                  Browse Markets
                </Button>
              </Link>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
