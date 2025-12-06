import React, { useEffect, useState } from "react";
import Splash from "./components/Splash/Splash";
import AppRouter from "./router/AppRouter";
import Background3D from "./components/Background3D";
import "./styles/threebg.css";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang");

    if (savedLang) {
      setShowSplash(false);
    }
  }, []);

  const handleLanguageSelected = () => {
    const el = document.querySelector(".splash-screen");

    if (el) {
      el.classList.add("fade-out");
    }

    // Remove splash AFTER fade-out completes
    setTimeout(() => {
      setShowSplash(false);
    }, 800); // 0.8s match CSS
  };

  if (showSplash) {
    return <Splash onLanguageSelected={handleLanguageSelected} />;
  }

  return (
    <>
      <Background3D />   {/* Load only AFTER splash */}
      <AppRouter />
    </>
  );
}
