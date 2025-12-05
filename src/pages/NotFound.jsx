import React from "react";
import { Link } from "react-router-dom";
import { useT } from "../i18n";

export default function NotFound(){
  const { t } = useT();
  return (
    <div style={{ padding:40, textAlign:"center" }}>
      <h2>{t({ ta: "பக்கம் காணாமல் போனது", en: "Page not found" })}</h2>
      <Link to="/">{t({ ta: "மீண்டும்", en: "Back to Home" })}</Link>
    </div>
  );
}
