import type { IconName } from './icons';
import type { TranslationKey } from '../i18n/ui';

/** Строка контакта: иконка и значение, справа кнопка копирования. */
export interface VCardContact {
  type: string;
  href: string;
  icon: IconName;
  /** Название канала — для подписи кнопки копирования */
  labelKey: TranslationKey;
  /** Что видно в строке */
  valueKey: TranslationKey;
  /** Что кладём в буфер — без tel:/mailto: */
  copy: string;
}

/** Строка-ссылка: название и подпись под ним, подпись видна всегда. */
export interface VCardLink {
  type: string;
  /** В какой группе визитки стоит ссылка */
  group: 'work' | 'social';
  href: string;
  icon: IconName;
  labelKey: TranslationKey;
  hintKey: TranslationKey;
}

const MAX_URL = 'https://max.ru/u/f9LHodD0cOLZogeP1J-Ng0ZKPflLiTQQTDGVkS9WbDT82Up2fxhxm9GxuQU';
const VK_URL = 'https://vk.com/roman_purtow';
const INSTAGRAM_URL = 'https://instagram.com/roman.purtow';
const THREADS_URL = 'https://www.threads.com/@roman.purtow';

export const vcardContacts: VCardContact[] = [
  {
    type: 'telegram',
    href: 'https://t.me/roman_purtow',
    icon: 'telegram',
    labelKey: 'telegram.title',
    valueKey: 'telegram.description',
    copy: '@roman_purtow',
  },
  {
    type: 'mail',
    href: 'mailto:rytrycon@gmail.com',
    icon: 'mail',
    labelKey: 'email.title',
    valueKey: 'email.description',
    copy: 'rytrycon@gmail.com',
  },
  {
    type: 'phone',
    href: 'tel:+79526797776',
    icon: 'phone',
    labelKey: 'phone.title',
    valueKey: 'phone.description',
    copy: '+7 952 679-77-76',
  },
  {
    // У MAX нет ника — в строке название, в буфер уходит ссылка на профиль
    type: 'max',
    href: MAX_URL,
    icon: 'max',
    labelKey: 'max.title',
    valueKey: 'max.title',
    copy: MAX_URL,
  },
  // Соцсети — как MAX: ники совпадают с телеграмом, поэтому в строке название площадки,
  // а в буфер уходит ссылка на профиль
  { type: 'vk', href: VK_URL, icon: 'vk', labelKey: 'vk.title', valueKey: 'vk.title', copy: VK_URL },
  { type: 'instagram', href: INSTAGRAM_URL, icon: 'instagram', labelKey: 'instagram.title', valueKey: 'instagram.title', copy: INSTAGRAM_URL },
  { type: 'threads', href: THREADS_URL, icon: 'threads', labelKey: 'threads.title', valueKey: 'threads.title', copy: THREADS_URL },
];

/** Публичные профили — для sameAs в разметке */
export const vcardProfiles = vcardContacts.filter(c => ['vk', 'instagram', 'threads'].includes(c.type));

export const vcardLinks: VCardLink[] = [
  { type: 'portfolio', group: 'work', href: 'https://experts.tilda.cc/roman-purtow', icon: 'portfolio', labelKey: 'portfolio.title', hintKey: 'portfolio.description' },
  {
    type: 'resume',
    group: 'work',
    href: 'https://drive.google.com/drive/folders/12dIbY-UeM19LdSKmtvPeecExkNq2hgUx?usp=sharing',
    icon: 'resume',
    labelKey: 'resume.title',
    hintKey: 'resume.description',
  },
  { type: 'github', group: 'work', href: 'https://github.com/baslie', icon: 'github', labelKey: 'github.title', hintKey: 'github.description' },
  { type: 'blog', group: 'social', href: 'https://t.me/purtochka_live', icon: 'blog', labelKey: 'blog.title', hintKey: 'blog.description' },
  { type: 'progulka', group: 'social', href: 'https://vk.com/tomsk_progulka', icon: 'progulka', labelKey: 'tomskWalk.title', hintKey: 'tomskWalk.description' },
];
