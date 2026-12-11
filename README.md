# Роман Пуртов — Agentic Engineer & маркетолог & дизайнер

<img src="https://roman-purtow.ru/images/roman.jpg" alt="Роман Пуртов" width="120" height="120" style="border-radius: 50%;" />

Сайт-визитка [roman-purtow.ru](https://roman-purtow.ru): визитка с контактами и лента кейсов и статей.

---

## Технологии

[Astro 6](https://astro.build/) · [Tailwind CSS v4](https://tailwindcss.com/) · [Lenis](https://lenis.darkroom.engineering/) (smooth scroll) · [sharp](https://sharp.pixelplumbing.com/) (обложки и og-картинки) · GitHub Actions (CI/CD)

## Разработка

**Быстрый старт:**

```bash
npm install && npm run dev
```

**Все команды:**

```bash
npm install              # установка зависимостей
npm run dev              # dev-сервер с HMR
npm run build            # продакшн-сборка в dist/
npm run preview          # превью продакшн-билда
npm run og               # og.jpg 1200×630 там, где его нет или cover.jpg новее
npm run covers           # обложки из covers-incoming/ → cover.jpg 1600×900 и og.jpg
```

## Структура

```
src/
  components/    # Astro-компоненты: ArticleCard, CornerNav, Icon и др.
    home/        # главная: визитка (VCard*) и лента (Feed*)
  layouts/       # Base, Article
  pages/         # index.astro, articles/[slug].astro, en/ — английская версия
  data/
    articles/    # <slug>.ts на кейс, внешние статьи в index.ts
    vcard.ts     # контакты и ссылки визитки
    schema.ts    # JSON-LD (Person, WebSite, статьи)
  i18n/          # ui.ts — строки RU/EN
  styles/        # input.css — Tailwind CSS
public/
  js/            # app.js, lenis.min.js — клиентские скрипты
  images/        # изображения, обложки кейсов (cover.jpg, og.jpg)
  videos/        # фоновое видео
  llms.txt       # описание сайта для LLM
scripts/         # build-og-images.mjs, import-covers.mjs
.github/
  workflows/     # deploy.yml — автодеплой на GitHub Pages
dist/            # результат сборки (не коммитится)
```

## Возможности

- Визитка: контакты с копированием в один клик, работы, блог и проекты
- Лента кейсов и статей с фильтром «Все / Кейсы / Статьи»
- Страница на каждый кейс с обложкой и og-картинкой
- Переключение языков (RU/EN) с полной локализацией
- Тёмная / светлая тема
- Фоновое видео
- Адаптивный дизайн
- Smooth scroll (Lenis)
- Разметка Schema.org (JSON-LD), sitemap и llms.txt
- Реквизиты самозанятого в визитке
- Автодеплой через GitHub Actions → GitHub Pages

---

## Мои контакты

- **Телефон:** +7 952 679-77-76
- **Почта:** [rytrycon@gmail.com](mailto:rytrycon@gmail.com)
- **Telegram:** [@roman_purtow](https://t.me/roman_purtow)
- **MAX:** [+7 952 679-77-76](https://max.ru/u/f9LHodD0cOLZogeP1J-Ng0ZKPflLiTQQTDGVkS9WbDT82Up2fxhxm9GxuQU)
- **ВКонтакте:** [@roman_purtow](https://vk.com/roman_purtow)
- **Instagram:** [@roman.purtow](https://instagram.com/roman.purtow)
- **Threads:** [@roman.purtow](https://www.threads.com/@roman.purtow)
- **GitHub:** [@baslie](https://github.com/baslie)

**Блог и проекты:**

- **Пурточка вещает:** [Telegram-канал](https://t.me/purtochka_live)
- **Томская Прогулка:** [ВКонтакте](https://vk.com/tomsk_progulka)
