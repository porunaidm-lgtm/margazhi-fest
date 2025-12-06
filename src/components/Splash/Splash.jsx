import React from "react";
import "./Splash.css";
import { useT } from "../../i18n";

export default function Splash({ onLanguageSelected }) {
  const ctx = useT();
  if (!ctx) return null;

  const { setLang } = ctx;

  const choose = (lang) => {
  localStorage.setItem("lang", lang);
  setLang(lang);
  onLanguageSelected(); // Trigger fade-out
};


  return (
    <div className="splash-screen">
      <div className="splash-card">
        <img src="/logo.png" alt="logo" className="splash-logo" />

        <h1 className="splash-title">மார்கழி இசை நாட்டு வைபவம்</h1>
        <p className="splash-sub">Margazhi Isai Natya Vaibhavam</p>

        <div className="splash-details">
          <div>நாள்: 13.12.2025</div>
          <div>இடம்: சென்னை (Chennai)</div>
          <div>நேரம்: காலை 09:30 – இரவு 09:30</div>
        </div>

        <div className="splash-actions">
          <button className="btn-lang" onClick={() => choose("ta")}>
            தமிழ்
          </button>
          <button className="btn-lang" onClick={() => choose("en")}>
            English
          </button>
        </div>
      </div>
    </div>
  );
}
