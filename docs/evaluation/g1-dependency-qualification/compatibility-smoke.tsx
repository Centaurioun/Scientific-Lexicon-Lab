import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';

export type RenderContract = { children: ReactNode };
export const element = <span>synthetic qualification probe</span>;
export const rendered = renderToString(element);
