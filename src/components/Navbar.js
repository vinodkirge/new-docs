// src/components/Navbar.js
import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar({ toggleSidebar }) {
  const { toggleLanguage, t } = useLanguage();

  return (
    <nav className="navbar">
      <h1>{t("navbar.title")}</h1>

      <div>
        <button onClick={toggleSidebar}>☰</button>
        <button onClick={toggleLanguage} className="lang-btn">
          {t("navbar.language")}
        </button>
      </div>
    </nav>
  );
}
