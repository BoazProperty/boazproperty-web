import type { LangCode } from '../langs';
import type { PageSet } from './types';
import { th } from './th';
import { en } from './en';
import { ru } from './ru';
import { zh } from './zh';
import { de } from './de';
import { no } from './no';
import { fr } from './fr';
import { it } from './it';

export { SLUGS } from './types';
export type { Slug, PageText, Section } from './types';
export const PAGES: Record<LangCode, PageSet> = { th, en, ru, zh, de, no, fr, it };
