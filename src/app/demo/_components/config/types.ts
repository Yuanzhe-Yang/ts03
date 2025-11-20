import type { Dispatch } from 'react';

export interface LocaleType {
    name: string;
    label: string;
}

export enum ThemeMode {
    LIGHT = 'light',
    DARK = 'dark',
}

export interface AppConfigState {
    locale: LocaleType;
    theme: {
        mode: `${ThemeMode}`;
        compact: boolean;
    };
}

export enum AppConfigActionType {
    CHANGE_LOCALE = 'CHANGE_LOCALE',
    CHANGE_THEME_MODE = 'CHANGE_THEME_MODE',
    CHANGE_THEME_COMPACT = 'CHANGE_THEME_COMPACT',
}

export type AppConfigAction =
    | { type: AppConfigActionType.CHANGE_LOCALE; payload: LocaleType }
    | { type: AppConfigActionType.CHANGE_THEME_MODE; payload: `${ThemeMode}` }
    | { type: AppConfigActionType.CHANGE_THEME_COMPACT; payload: boolean };

export interface AppConfigContextType {
    state: AppConfigState;
    dispatch: Dispatch<AppConfigAction>;
}
