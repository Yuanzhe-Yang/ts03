// src/contexts/AppConfig/hooks.ts (或者直接写在 AppConfigContext.tsx 里)

import { use, useCallback } from 'react';

import type { LocaleType } from './types';

import { AppConfigContext } from './index';
import { AppConfigActionType } from './types';

/**
 * 适配器 Hook：模拟旧的 use(LocaleContext)
 */
export const useLocale = () => {
    const context = use(AppConfigContext);
    if (!context) {
        throw new Error('useLocale must be used within an AppConfigProvider');
    }

    const { state, dispatch } = context;

    // 创建一个假的、但行为正确的 setLocale 函数
    const setLocale = useCallback(
        (locale: LocaleType) => {
            dispatch({ type: AppConfigActionType.CHANGE_LOCALE, payload: locale });
        },
        [dispatch],
    );

    // 返回旧组件期望的结构
    return {
        locale: state.locale,
        setLocale,
    };
};

/**
 * 适配器 Hook：模拟旧的 use(ThemeContext)
 */
export const useTheme = () => {
    const context = use(AppConfigContext);
    if (!context) {
        throw new Error('useTheme must be used within an AppConfigProvider');
    }

    const { state, dispatch } = context;
    // 返回旧组件期望的结构，但数据源是 AppConfigContext
    return {
        state: state.theme, // 只返回 state 中的 theme 部分
        dispatch, // dispatch 函数可以直接复用
    };
};
