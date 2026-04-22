import { HomeScreen } from "@/screens/HomeScreen";
import { SplashScreen } from "@/screens/SplashScreen";
import React, { useCallback, useState } from "react";

export default function Home() {
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashFinish = useCallback(() => {
    setSplashDone(true);
  }, []);

  if (!splashDone) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }
  return <HomeScreen />;
}
