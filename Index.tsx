import { Link } from "react-router-dom";
import { ArrowRight, MessagesSquare } from "lucide-react";
import Logo from "@/components/auth/Logo";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <main className="min-h-dvh flex flex-col">
      <header className="flex items-center justify-between px-6 sm:px-10 py-6">
        <Logo />
        <nav className="flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost" className="text-foreground/80 hover:text-foreground">
              Sign in
            </Button>
          </Link>
          <Link to="/register">
            <Button className="btn-glow border-0 text-primary-foreground">Get started</Button>
          </Link>
        </nav>
      </header>

      <section className="relative flex-1 grid place-items-center px-6 py-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl text-center space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <MessagesSquare className="h-3.5 w-3.5 text-primary" />
            Real-time chat, built for modern teams
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Conversations that
            <span className="block bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              move at your speed.
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            YoChat brings your team, DMs, channels, and threads together in one calm,
            beautifully fast workspace.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/register">
              <Button className="btn-glow h-12 px-6 text-base font-semibold border-0 text-primary-foreground">
                Create your account
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="h-12 px-6 text-base border-border/70 bg-card/40 backdrop-blur">
                I already have an account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
