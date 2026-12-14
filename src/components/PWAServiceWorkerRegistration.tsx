"use client";

import { useEffect } from "react";

export default function PWAServiceWorkerRegistration() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    const register = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });
      } catch (error) {
        console.error(
          "TAIOS service worker registration failed.",
          error,
        );
      }
    };

    void register();
  }, []);

  return null;
}
