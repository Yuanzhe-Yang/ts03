// src/app/demo/page.tsx
import type { FC } from 'react';

import { UnifiedDemo } from './_components/config';
import $styles from './page.module.css';

const DemoPage: FC = () => (
    <div className={$styles.demo}>
        <UnifiedDemo />
    </div>
);

export default DemoPage;
