import type { Locale } from 'antd/es/locale';

import enUS from 'antd/es/locale/en_US';
import zhCN from 'antd/es/locale/zh_CN';

import type { AppConfigState, LocaleType } from './types';

export const localeData: Record<string, Locale> = {
    en_US: enUS,
    zh_CN: zhCN,
};

export const locales: LocaleType[] = [
    {
        name: 'en_US',
        label: '🇺🇸 english(US)',
    },
    {
        name: 'zh_CN',
        label: '🇨🇳 简体中文',
    },
];

export const initialState: AppConfigState = {
    locale: locales[0],
    theme: {
        mode: 'light',
        compact: false,
    },
};
