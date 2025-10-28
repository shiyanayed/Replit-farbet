import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">FarBet</h3>
            <p className="text-sm text-muted-foreground">
              The premier prediction market for Farcaster users.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/markets">
                  <a className="text-muted-foreground hover:text-foreground">Markets</a>
                </Link>
              </li>
              <li>
                <Link href="/how-it-works">
                  <a className="text-muted-foreground hover:text-foreground">How It Works</a>
                </Link>
              </li>
              <li>
                <Link href="/fees">
                  <a className="text-muted-foreground hover:text-foreground">Fee Structure</a>
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms">
                  <a className="text-muted-foreground hover:text-foreground">Terms of Service</a>
                </Link>
              </li>
              <li>
                <Link href="/privacy">
                  <a className="text-muted-foreground hover:text-foreground">Privacy Policy</a>
                </Link>
              </li>
              <li>
                <Link href="/responsible-betting">
                  <a className="text-muted-foreground hover:text-foreground">
                    Responsible Betting
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://warpcast.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Farcaster
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 FarBet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
