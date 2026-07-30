import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6">
      <h1 className="text-xl font-bold tracking-tight">
        TrustStack<span className="text-orange-500">AI</span>
      </h1>

      <div className="hidden items-center gap-8 md:flex">
        <a
          href="#"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Features
        </a>

        <a
          href="#"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Github
        </a>
      </div>

      <Button>Connect Wallet</Button>
    </nav>
  );
}
