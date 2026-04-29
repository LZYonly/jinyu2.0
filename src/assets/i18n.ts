import { reactive, computed } from 'vue';

type Language = 'en' | 'zh' | 'de' | 'fr';

interface Translations {
  [key: string]: {
    en: string;
    zh: string;
    de: string;
    fr: string;
  };
}

const translations: Translations = {
  home: { en: 'Home', zh: '首页', de: 'Startseite', fr: 'Accueil' },
  products: { en: 'Products', zh: '产品中心', de: 'Produkte', fr: 'Produits' },
  cases: { en: 'Cases', zh: '案例', de: 'Fälle', fr: 'Cas' },
  application: { en: 'Application', zh: '应用场景', de: 'Anwendung', fr: 'Application' },
  news: { en: 'News', zh: '新闻', de: 'Nachrichten', fr: 'Nouvelles' },
  about: { en: 'About Us', zh: '关于我们', de: 'Über uns', fr: 'À propos' },
  contact: { en: 'Contact', zh: '联系我们', de: 'Kontakt', fr: 'Contact' },
  more: { en: 'Learn More', zh: '了解更多', de: 'Mehr erfahren', fr: 'En savoir plus' },
  quality: { en: 'Quality First', zh: '质量为先', de: 'Qualität zuerst', fr: 'La qualité d\'abord' },
  innovation: { en: 'Innovation', zh: '持续创新', de: 'Innovation', fr: 'Innovation' },
  global: { en: 'Global Supply', zh: '全球供应', de: 'Globale Versorgung', fr: 'Approvisionnement mondial' },
};

const state = reactive({
  currentLang: (localStorage.getItem('lang') as Language) || 'en'
});

export function useI18n() {
  const t = (key: string): string => {
    const val = translations[key]?.[state.currentLang];
    return typeof val === 'string' ? val : key;
  };

  const setLanguage = (lang: Language) => {
    state.currentLang = lang;
    localStorage.setItem('lang', lang);
  };

  const currentLang = computed(() => state.currentLang);

  return { t, setLanguage, currentLang };
}
