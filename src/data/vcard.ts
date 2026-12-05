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

export interface VCardSocial {
  type: string;
  href: string;
  icon: IconName;
  labelKey: TranslationKey;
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
];

/** Кружки в конце группы «Соцсети и блоги» */
export const vcardSocials: VCardSocial[] = [
  { type: 'instagram', href: 'https://instagram.com/roman.purtow', icon: 'instagram', labelKey: 'instagram.title' },
  { type: 'threads', href: 'https://www.threads.com/@roman.purtow', icon: 'threads', labelKey: 'threads.title' },
  { type: 'vk', href: 'https://vk.com/roman_purtow', icon: 'vk', labelKey: 'vk.title' },
];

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
