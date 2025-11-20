export interface LocaleType {
    name: string;
    label: string;
}

export interface LocaleState {
    locale: LocaleType;
    setLocale: (locale: LocaleType) => void;
}
