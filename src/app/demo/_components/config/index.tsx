'use client';

import type { FC, PropsWithChildren } from 'react';

import { Calendar, Select, Switch } from 'antd';
import { createContext, use, useEffect, useMemo, useReducer } from 'react';

import type { AppConfigAction, AppConfigContextType, AppConfigState } from './types';

import { initialState, locales } from './constants';
import { AppConfigActionType, ThemeMode } from './types';

const reducer = (state: AppConfigState, action: AppConfigAction): AppConfigState => {
    switch (action.type) {
        case AppConfigActionType.CHANGE_LOCALE:
            return { ...state, locale: action.payload };

        case AppConfigActionType.CHANGE_THEME_MODE:
            return {
                ...state,
                theme: { ...state.theme, mode: action.payload },
            };

        case AppConfigActionType.CHANGE_THEME_COMPACT:
            return {
                ...state,
                theme: { ...state.theme, compact: action.payload },
            };

        default:
            return state;
    }
};

// 3. Context 对象 (信道)
export const AppConfigContext = createContext<AppConfigContextType | null>(null);

// 4. Provider 组件 (引擎 & 广播站)
export const AppConfigProvider: FC<PropsWithChildren> = ({ children }) => {
    // 请你帮我创建一个状态管理实例。状态更新的规则请参考 reducer 这本《说明书》，初始状态请使用 initialState
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove('light', 'dark');
        html.classList.add(state.theme.mode);
    }, [state.theme.mode]);

    const value = useMemo(() => ({ state, dispatch }), [state]);
    // 它把从 useReducer 得到的 state (当前状态) 和 dispatch (指令发射器) 打包成一个 value 对象。
    return <AppConfigContext value={value}>{children}</AppConfigContext>;
};

// --- 第三部分：创建“用户界面” (消费者组件) ---

/**
 * 统一的配置选择器组件
 */
export const ConfigSelectors: FC = () => {
    // 订阅 Provider 广播的数据 (use(Context))，显示 state，并调用 dispatch 来发送更新指令
    const context = use(AppConfigContext);
    if (!context) return null; // 安全检查
    const { state, dispatch } = context;

    const handleLocaleChange = (value: string) => {
        const selectedLocale = locales.find((l) => l.name === value);
        if (selectedLocale) {
            dispatch({ type: AppConfigActionType.CHANGE_LOCALE, payload: selectedLocale });
        }
    };

    const handleThemeModeChange = () => {
        const newMode = state.theme.mode === ThemeMode.LIGHT ? ThemeMode.DARK : ThemeMode.LIGHT;
        dispatch({ type: AppConfigActionType.CHANGE_THEME_MODE, payload: newMode });
    };

    const handleCompactChange = () => {
        dispatch({ type: AppConfigActionType.CHANGE_THEME_COMPACT, payload: !state.theme.compact });
    };

    return (
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
            <Select
                value={state.locale.name}
                onChange={handleLocaleChange}
                style={{ width: '150px' }}
            >
                {locales.map((l) => (
                    <Select.Option key={l.name} value={l.name}>
                        {l.label}
                    </Select.Option>
                ))}
            </Select>

            <Switch
                checkedChildren="🌛"
                unCheckedChildren="☀️"
                checked={state.theme.mode === ThemeMode.DARK}
                onChange={handleThemeModeChange}
            />

            <Switch
                checkedChildren="紧凑"
                unCheckedChildren="正常"
                checked={state.theme.compact}
                onChange={handleCompactChange}
            />
        </div>
    );
};

/**
 * Demo 页面，用于展示和使用统一的配置
 */
export const UnifiedDemo: FC = () => {
    const context = use(AppConfigContext);
    if (!context) return null;
    const { state } = context;
    const { locale, theme } = state;

    return (
        <div>
            <h2>统一状态管理 Demo</h2>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                }}
            >
                <p>当前语言: 「{locale.label}」</p>
                <p>主题模式: 「{theme.mode === 'dark' ? '暗黑' : '明亮'}」</p>
                <p>是否紧凑: 「{theme.compact ? '是' : '否'}」</p>

                <ConfigSelectors />

                <div style={{ maxWidth: '300px', border: '1px solid #ccc', borderRadius: '8px' }}>
                    <Calendar fullscreen={false} />
                </div>
            </div>
        </div>
    );
};
