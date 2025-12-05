import { createContext, useContext, useState, useEffect } from "react";

const I18nContext = createContext(null);

export function TranslationsProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "ta";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const t = (obj) => {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.ta || obj.en || "";
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useT() {
  return useContext(I18nContext);
}
