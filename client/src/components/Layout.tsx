import { Link, useLocation } from "wouter";
import { LayoutGrid, PlusCircle, History } from "lucide-react";
import eveeLogo from "@assets/evee-logo-option4.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col grid-pattern">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center px-4 md:px-6 max-w-7xl mx-auto">
          <Link href="/">
            <div className="mr-8 flex items-center space-x-2.5 cursor-pointer group">
              <div className="relative">
                <img src={eveeLogo} alt="EVEE Logo" className="h-8 w-8 rounded-lg transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <span className="hidden font-display text-lg font-bold sm:inline-block tracking-tight text-foreground">
                EVEE <span className="text-primary font-medium">Suggestions Fit Finder</span>
              </span>
            </div>
          </Link>
          
          <nav className="flex items-center space-x-1 text-sm font-medium flex-1 justify-end md:justify-start">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-md transition-all ${location === '/' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}`}
              data-testid="link-new-assessment"
            >
              New Assessment
            </Link>
            <Link
              href="/history"
              className={`px-3 py-1.5 rounded-md transition-all ${location === '/history' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}`}
              data-testid="link-history"
            >
              History
            </Link>
            <Link
              href="/explore"
              className={`px-3 py-1.5 rounded-md transition-all ${location === '/explore' ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}`}
              data-testid="link-explore"
            >
              Explore
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container max-w-5xl mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      <footer className="border-t border-border/30 py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-20 md:flex-row px-4 max-w-7xl mx-auto">
          <p className="text-center text-sm leading-loose text-muted-foreground/60 md:text-left">
            Built for EVEE Product Teams
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground/40">
            <span>Internal Tool</span>
            <span className="w-1 h-1 rounded-full bg-primary/30" />
            <span>v1.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
