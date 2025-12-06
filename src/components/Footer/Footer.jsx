import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="app-footer">

      <div className="footer-inner">

        {/* Social Icons */}
        <div className="footer-social">
          <a href="#" aria-label="Facebook" className="icon fb"></a>
          <a href="#" aria-label="Twitter" className="icon tw"></a>
          <a href="#" aria-label="Instagram" className="icon ig"></a>
          <a href="#" aria-label="YouTube" className="icon yt"></a>
        </div>

        {/* Copyright */}
        <div className="footer-copy">
          © Margazhi Isai 2025 — All Rights Reserved
        </div>

      </div>

    </footer>
  );
}
