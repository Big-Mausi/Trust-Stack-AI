"use client";

import { Button } from "@/components/ui/button";
import { connectWallet, userSession } from "@/lib/stacks/wallet";

export default function ConnectWallet() {
  const isSignedIn = userSession.isUserSignedIn();

  if (isSignedIn) {
    const userData = userSession.loadUserData();

    return (
      <Button variant="secondary">
        {userData.profile.stxAddress.mainnet.slice(0, 6)}...
        {userData.profile.stxAddress.mainnet.slice(-4)}
      </Button>
    );
  }

  return (
    <Button
      onClick={() => {
        console.log("Button clicked");
        connectWallet();
      }}
    >
      Connect Wallet
    </Button>
  );
}
