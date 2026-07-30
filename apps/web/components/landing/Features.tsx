import { ShieldCheck, ScanSearch, Bot, Icon } from "lucide-react";
import { title } from "process";

const features = [
  {
    icon: ShieldCheck,
    title: "Reputation Passport",
    description:
      "Build a verifiable on-chain reputtion based on your wallet activity and interactions.",
  },
  {
    icon: ScanSearch,
    title: "Walet Risk Analyzer",
    description:
      "Get plain-English explanations of smart contracts and transaction requests before you sign.",
  },
  {
    icon: Bot,
    title: "AI Guardian",
    description:
      "Get plain-English explanations of smart contracts and transaction requests before you sign.",
  },
];

export function Features() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <div className="text-center">
        <h2 className="text-4xl font-bold tracking-tight">
          Everything you need to transact with confidence
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          TrustStack AI combines blockchain transparency with AI-powered
          assistance to help you make safer decisions.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-2xl border p-8 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon className="h-10 w-10 text-orange-500" />

              <h3 className="mt-6 text-xl font-semibold">{feature.title}</h3>

              <p className="mt-3 text-muted-foreground leading-7">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
