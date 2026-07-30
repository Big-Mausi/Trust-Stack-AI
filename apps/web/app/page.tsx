import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import ConnectWallet from "@/components/wallet/ConnectWallet";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <ConnectWallet />
    </>
  );
}
