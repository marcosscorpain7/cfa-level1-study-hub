import type { RichStudyModule } from '../../types/study';
import { m1 } from './quant/m1';
import { m2 } from './quant/m2';
import { m3 } from './quant/m3';
import { m4 } from './quant/m4';
import { m5 } from './quant/m5';
import { m6 } from './quant/m6';
import { m7 } from './quant/m7';
import { m8 } from './quant/m8';
import { m9 } from './quant/m9';
import { m10 } from './quant/m10';
import { m11 } from './quant/m11';

export const RICH_MODULES: RichStudyModule[] = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11];

export const RICH_MODULE_MAP: Record<string, RichStudyModule> = Object.fromEntries(
  RICH_MODULES.map((mod) => [mod.id, mod]),
);

export function getRichModule(moduleId: string): RichStudyModule | undefined {
  return RICH_MODULE_MAP[moduleId];
}
