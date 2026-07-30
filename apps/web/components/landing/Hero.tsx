import { Button } from "@/components/ui/button";
import { Navbar } from "./Navbar";

export function Hero() {
  return (
    <main className="min-h-screen px-8">
      <div className="mx-auto max-w-7xl">
        <Navbar />
        <section className="flex min-h-[80vh] flex-col items-center justify-center text-center">
          <span className="rounded-full border px-4 py-2 text-sm">
            Built on Stacks
          </span>
          <h1 className="mt-8 max-w-5xl text-6xl font-bold tracking-tight md:text-7xl">
            Trust Before Every Transaction
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            Analyze wallets, understand smart contracts, build your on-chain
            reputation, and sign with confidence.
          </p>

          <div className="mt-10 flex gap-4">
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
