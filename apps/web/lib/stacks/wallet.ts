import { AppConfig, UserSession, showConnect } from "@stacks/connect";

const appConfig = new AppConfig(["store_write", "publish_data"]);

export const userSession = new UserSession({
  appConfig,
});

export function connectWallet() {
  showConnect({
    userSession,
    appDetails: {
      name: "TrustStack AI",
      icon: window.location.origin + "/logo.png",
    },
    onFinish: () => {
      window.location.reload();
    },
    onCancel: () => {
      console.log("Wallet connection cancelled.");
    },
  });
}
