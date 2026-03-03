"use client";

import { useTranslation } from "react-i18next";
import { FaGlobe } from "react-icons/fa";

export default function LangSwitcher() {
    const { i18n } = useTranslation();
    const currentLang = i18n.language?.startsWith("en") ? "en" : "vi";

    const toggle = () => {
        const next = currentLang === "vi" ? "en" : "vi";
        i18n.changeLanguage(next);
    };

    return (
        <button
            onClick={toggle}
            title={currentLang === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-200 hover:border-red-300 hover:text-red-600 transition-all text-neutral-500 text-xs font-bold tracking-wide"
        >
            <FaGlobe className="text-xs" />
            {currentLang === "vi" ? "VI" : "EN"}
        </button>
    );
}
