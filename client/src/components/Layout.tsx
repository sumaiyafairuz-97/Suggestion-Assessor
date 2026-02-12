import { Link, useLocation } from "wouter";
import { LayoutGrid, PlusCircle, History } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center px-4 md:px-6 max-w-7xl mx-auto">
          <Link href="/">
            <div className="mr-8 flex items-center space-x-2 cursor-pointer group">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
                <LayoutGrid className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="hidden font-display text-lg font-bold sm:inline-block tracking-tight text-foreground">
                EVEE <span className="text-muted-foreground font-normal">Suggestion Fit Finder</span>
              </span>
            </div>
          </Link>
          
          <nav className="flex items-center space-x-6 text-sm font-medium flex-1 justify-end md:justify-start">
            <Link href="/" className={`transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
              New Assessment
            </Link>
            <Link href="/history" className={`transition-colors hover:text-primary ${location === '/history' ? 'text-primary' : 'text-muted-foreground'}`}>
              History
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
             {/* Placeholder for future user menu */}
             <div className="h-8 w-8 rounded-full bg-secondary border border-border"></div>
          </div>
        </div>
      </header>

      <main className="flex-1 container max-w-5xl mx-auto px-4 py-8 md:py-12">
        {children}
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 max-w-7xl mx-auto">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for EVEE Product Teams. Internal Tool.
          </p>
        </div>
      </footer>
    </div>
  );
}
