import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { TrendingUp, Zap, Shield, ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/Prediction_market_hero_visual_5f99762d.png";

export default function Home() {
  const steps = [
    {
      icon: TrendingUp,
      title: "Choose a Market",
      description: "Browse prediction markets on Farcaster user activity and metrics",
    },
    {
      icon: Zap,
      title: "Place Your Bet",
      description: "Bet directly from your Farcaster wallet with transparent fees",
    },
    {
      icon: Shield,
      title: "Win Based on Outcome",
      description: "Markets resolve automatically based on verified Farcaster data",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 z-10"
            style={{
              backgroundImage: `url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background" />
          </div>
          
          <div className="relative z-20 container py-24 md:py-32">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                Predict. Bet. Win on Farcaster
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                The premier prediction market for Farcaster. Bet on cast counts, engagement
                metrics, and more using your Farcaster wallet.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/markets">
                  <Button size="lg" variant="default" data-testid="button-explore-markets">
                    Explore Markets
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
                    data-testid="button-learn-more"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Start predicting Farcaster activity in three simple steps
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {steps.map((step, index) => (
                <Card key={index} className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Transparent Fee Structure
                </h2>
                <p className="text-muted-foreground text-lg">
                  Simple, straightforward pricing with no hidden fees
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-8">
                  <div className="space-y-4">
                    <div className="text-4xl font-bold font-mono">$0.20</div>
                    <h3 className="text-xl font-semibold">Base Fee</h3>
                    <p className="text-muted-foreground">
                      Flat fee charged on every bet placement, sent directly to the platform
                      wallet
                    </p>
                  </div>
                </Card>

                <Card className="p-8">
                  <div className="space-y-4">
                    <div className="text-4xl font-bold font-mono">1.5%</div>
                    <h3 className="text-xl font-semibold">Win Fee</h3>
                    <p className="text-muted-foreground">
                      Small percentage taken from winnings on withdrawal, ensuring sustainable
                      operations
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card">
          <div className="container text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Start Predicting?
              </h2>
              <p className="text-muted-foreground text-lg">
                Connect your Farcaster wallet and explore active prediction markets
              </p>
              <div className="pt-4">
                <Link href="/markets">
                  <Button size="lg" data-testid="button-start-betting">
                    Start Betting Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
