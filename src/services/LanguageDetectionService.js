// Language Detection Service
export class LanguageDetectionService {
  constructor() {
    this.languages = {
      "ja": { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
      "or": { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", flag: "🇮🇳" },
      "hi": { code: "hi", name: "Hindi", nativeName: "हिंदी", flag: "🇮🇳" },
      "en": { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
      "zh": { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳" },
      "es": { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
    };

    this.sampleTexts = {
      ja: "サーバーがダウンして",
      or: "ମୁଁ ଲଗ୍ ଇନ୍",
      hi: "Mera sara data",
      en: "The server is down",
      zh: "服务器已停机",
      es: "El servidor está caído",
    };
  }

  // Detect language from text
  detectLanguage(text) {
    if (!text || text.length === 0) return { code: "en", name: "English", confidence: 0 };

    // Check for specific scripts
    if (/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/.test(text)) {
      return { code: "ja", name: "Japanese (日本語)", confidence: 95 };
    }
    if (/[\u0B00-\u0B7F]/.test(text)) {
      return { code: "or", name: "Odia (ଓଡ଼ିଆ)", confidence: 95 };
    }
    if (/[\u0900-\u097F]/.test(text)) {
      return { code: "hi", name: "Hindi (हिंदी)", confidence: 95 };
    }
    if (/[\u4E00-\u9FFF]/.test(text)) {
      return { code: "zh", name: "Chinese (中文)", confidence: 90 };
    }

    // Default to English
    return { code: "en", name: "English", confidence: 50 };
  }

  // Get language info
  getLanguageInfo(code) {
    return this.languages[code] || this.languages["en"];
  }

  // Translate (simulated)
  translate(text, fromLang, toLang) {
    // In production, use Google Translate API
    const translations = {
      "ja→en": "The server is down and no one can access it. Please respond immediately.",
      "or→en": "I cannot log in, the page keeps refreshing automatically.",
      "hi→en": "All my data has been deleted, I need to restore a backup.",
    };

    const key = `${fromLang}→${toLang}`;
    return translations[key] || text;
  }

  // Get all supported languages
  getSupportedLanguages() {
    return Object.values(this.languages);
  }
}

export default LanguageDetectionService;
