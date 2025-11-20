'use client';
import type { FC } from 'react';

import { Button } from 'antd';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';

import $styles from './style.module.css';

const EffectDemo: FC = () => {
    const [count, setCount] = useState(0);
    const inited = useRef(count);

    useEffect(() => {
        if (inited.current !== count) {
            inited.current = count;
            console.log('changed');
        }
    }, [count]);

    const [red, setRed] = useState<boolean>(false);
    const [ghost, setGhost] = useState<boolean>(false);
    const [width, setWidth] = useState(0);
    const toggleGhostBtn = () => setGhost(!ghost);
    const resizeHandle = () => setWidth(window.innerWidth);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setWidth(window.innerWidth);
            console.log('浏览器宽度改变');
            window.addEventListener('resize', resizeHandle);
        }
        return () => {
            window.removeEventListener('resize', resizeHandle);
        };
    }, [width]);
    useEffect(() => {
        (async () => {
            await new Promise((resolve) => {
                setTimeout(() => resolve(true), 1000);
            });
            setRed(ghost);
        })();
    }, [ghost]);
    useEffect(() => {
        console.log('只在第一次或重新渲染组件时触发');
    }, []);

    return (
        <div className={clsx($styles.container, 'w-80')}>
            <h2 className="text-center">useRef Demo</h2>
            <p className="py-5 text-center">{count}</p>
            <div className="flex justify-around">
                <Button onClick={() => setCount(Math.ceil(Math.random() * 10))} type="dashed">
                    变化
                </Button>
            </div>
        </div>
    );
};
export default EffectDemo;
