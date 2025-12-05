import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useT } from "../../i18n";
import "./Header.css";

export default function Header() {
  const { t, lang, setLang } = useT();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleLang = () => setLang(lang === "ta" ? "en" : "ta");

  return (
    <header className="app-header">

      {/* LOGO CENTER */}
      <div className="header-logo-container">
        <Link to="/">
          <img
            src="/performers/vr-logo.jpg"
            alt="VR Fest Hub"
            className="header-logo"
          />
        </Link>

        {/* BILINGUAL TITLE */}
        <h1 className="header-title">
          {t({
            ta: "மார்கழி வைப்பவம் 2025",
            en: "Margazhi Vaibhavam 2025"
          })}
        </h1>
      </div>


      {/* DESKTOP NAVIGATION */}
      <div className="header-inner">
        <nav className="nav-links">
          <Link to="/">
            {t({ ta: "நேர அட்டவணை", en: "View Slots" })}
          </Link>

          <button className="lang-btn" onClick={toggleLang}>
            {lang === "ta" ? "EN" : "TA"}
          </button>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>


      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            {t({ ta: "நேர அட்டவணை", en: "View Slots" })}
          </Link>

          <button className="lang-btn" onClick={toggleLang}>
            {lang === "ta" ? "EN" : "TA"}
          </button>
        </div>
      )}

    </header>
  );
}
