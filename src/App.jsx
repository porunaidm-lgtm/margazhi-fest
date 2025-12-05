import React, { useEffect, useState } from "react";
import Splash from "./components/Splash/Splash";
import AppRouter from "./router/AppRouter";
import { useT } from "./i18n";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang");

    // If language not selected → show splash
    if (!savedLang) {
      setShowSplash(true);
    } else {
      // User already selected → go to home directly
      setShowSplash(false);
    }
  }, []);

  if (showSplash) {
    return <Splash onLanguageSelected={() => setShowSplash(false)} />;
  }

  return <AppRouter />;
}
