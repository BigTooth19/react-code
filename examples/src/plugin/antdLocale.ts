import type { Locale } from 'antd/es/locale';
import dayjs from 'dayjs';

// 语言映射关系
const LOCALE_MAPPING = {
  'zh-CN': {
    antd: () => import('antd/locale/zh_CN'),
    dayjs: () => import('dayjs/locale/zh-cn'),
    dayjsLocale: 'zh-cn'
  },
  'en': {
    antd: () => import('antd/locale/en_US'),
    dayjs: () => import('dayjs/locale/en'),
    dayjsLocale: 'en'
  },
};
export type loadLocaleParam = keyof typeof LOCALE_MAPPING;
export interface LocaleConfig {
  antd: Locale;
  dayjsLocale: string;
}

export async function loadLocale(locale: loadLocaleParam): Promise<LocaleConfig> {
  try {
    // 并行加载语言包
    const [antdLocale, dayjsLocale] = await Promise.all([
      LOCALE_MAPPING[locale].antd(),
      LOCALE_MAPPING[locale].dayjs()
    ]);

    // 设置 dayjs 语言
    dayjs.locale(LOCALE_MAPPING[locale].dayjsLocale);

    return {
      antd: antdLocale.default,
      dayjsLocale: LOCALE_MAPPING[locale].dayjsLocale
    };
  } catch (error) {
    console.error('Failed to load locale:', error);
    throw error;
  }
}