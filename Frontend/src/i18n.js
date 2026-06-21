import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import translationEN from "./Language/English.json";
import translationKN from "./Language/Kannada.json";
import translationHI from "./Language/Hindi.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: translationEN },
      kn: { translation: translationKN },
      hi: { translation: translationHI },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;
