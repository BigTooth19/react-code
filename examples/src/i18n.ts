import i18n from "i18next";
import Cookies from 'js-cookie';
import { initReactI18next } from "react-i18next";
import en from './locales/en/translation.json';
import zhCN from './locales/zh-CN/translation.json';
i18n.use(initReactI18next).init({
  lng: Cookies.get('tam-lang') || 'en',
  fallbackLng: false,
  debug: true,
  resources: {
    // ract-i18next，必须使用zh-CN(遵循BCP 47标准，国家/地区代码大写)，使用zh-cn语言包不加载
    'zh-CN': {
      translation: zhCN
    },
    'en': {
      translation: en
    }
  },
  interpolation: { escapeValue: false },
});
export default i18n;