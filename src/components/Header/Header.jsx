import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useT } from "../../i18n";
import { schedule2026 } from "../../data/schedule-2026";
import "./Header.css";

export default function Header() {
  const { t, lang, setLang } = useT();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showSlotDropdown, setShowSlotDropdown] = useState(false);
  const [hoverItem, setHoverItem] = useState(null);

  const toggleLang = () => setLang(lang === "ta" ? "en" : "ta");

  return (
    <header className="app-header">

      {/* LOGO */}
      <div className="header-logo-container">
        <Link to="/">
          <img src="/performers/vr-logo.jpg" className="header-logo" />
        </Link>

        <h1 className="header-title">
          {t({
            ta: "மார்கழி வைப்பவம் 2025",
            en: "Margazhi Vaibhavam 2025"
          })}
        </h1>
      </div>

      {/* MENU TOGGLE (DESKTOP + MOBILE) */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* UNIVERSAL MENU PANEL */}
      {menuOpen && (
        <div className="universal-menu">

          {/* SLOT ICON */}
          <div
            className="nav-icon-block"
            onMouseEnter={() => setHoverItem("slots")}
            onMouseLeave={() => setHoverItem(null)}
            onClick={() => setShowSlotDropdown(!showSlotDropdown)}
          >
            <div className="nav-icon">⏰</div>

            {hoverItem === "slots" && (
              <div className="icon-float-label">View Slots</div>
            )}
          </div>

          {/* SLOT DROPDOWN LIST */}
          {showSlotDropdown && (
            <div className="dropdown-panel">
              {schedule2026.map((slot) => (
                <Link
                  key={slot.timeId}
                  to={`/slot/${slot.timeId}`}
                  className="dropdown-item"
                  onClick={() => setMenuOpen(false)}
                >
                  <strong>{t(slot.time)}</strong> —{" "}
                  {slot.note === "SOLO"
                    ? t({ ta: "தனி", en: "Solo" })
                    : t({ ta: "குழு", en: "Group" })}
                  <div className="small-name">
                    {t(slot.performers[0].name)}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* LANGUAGE ICON */}
          <div
            className="nav-icon-block"
            onMouseEnter={() => setHoverItem("lang")}
            onMouseLeave={() => setHoverItem(null)}
            onClick={toggleLang}
          >
            <div className="nav-icon">🌐</div>

            {hoverItem === "lang" && (
              <div className="icon-float-label">
                {lang === "ta" ? "English" : "தமிழ்"}
              </div>
            )}
          </div>
        </div>
      )}

    </header>
  );
}
