import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import vi from "./locales/vi.json";
import en from "./locales/en.json";

const resources = {
    vi: { translation: vi },
    en: { translation: en },
};

i18n
    .use(LanguageDetector)       // tự detect ngôn ngữ từ localStorage / browser
    .use(initReactI18next)       // kết nối với React
    .init({
        resources,
        fallbackLng: "vi",       // mặc định tiếng Việt
        supportedLngs: ["vi", "en"],
        interpolation: {
            escapeValue: false,  // React đã escape rồi
        },
        detection: {
            order: ["localStorage", "navigator"],
            caches: ["localStorage"],
            lookupLocalStorage: "car-showroom-lang",
        },
    });

export default i18n;
