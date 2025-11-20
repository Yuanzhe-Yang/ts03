'use client';

import type { FC, PropsWithChildren } from 'react';

import { px2remTransformer, StyleProvider } from '@ant-design/cssinjs';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { App as AntdApp, ConfigProvider, theme } from 'antd';
import { use, useMemo } from 'react';
import '@ant-design/v5-patch-for-react-19';

import { AppConfigContext, AppConfigProvider } from './_components/config';
import { initialState, localeData } from './_components/config/constants';
import $styles from './layout.module.css';

const px2rem = px2remTransformer();
const DemoAntd: FC<PropsWithChildren> = ({ children }) => {
    const context = use(AppConfigContext);
    const state = context ? context.state : initialState;

    const antdLocaleData = useMemo(() => {
        return localeData[state.locale.name];
    }, [state.locale.name]);

    const algorithm = useMemo(() => {
        const result = [state.theme.compact ? theme.compactAlgorithm : theme.defaultAlgorithm];
        if (state.theme.mode === 'dark') result.push(theme.darkAlgorithm);
        return result;
    }, [state.theme]);

    return (
        <ConfigProvider
            locale={antdLocaleData}
            theme={{
                algorithm,
                // 启用css变量
                cssVar: true,
                hashed: false,
                token: {},
            }}
        >
            <AntdApp>
                <StyleProvider transformers={[px2rem]}>
                    <div className={$styles.layout}>{children}</div>
                </StyleProvider>
            </AntdApp>
        </ConfigProvider>
    );
};

const DemoLayout: FC<PropsWithChildren> = ({ children }) => (
    <AntdRegistry>
        <AppConfigProvider>
            <DemoAntd>{children}</DemoAntd>
        </AppConfigProvider>
    </AntdRegistry>
);
export default DemoLayout;
