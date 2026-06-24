# AVI Exteriors — план доработки до сдачи

> Чеклист для ручной проверки. Отмечай `[x]` по мере выполнения.
> Сайт: подрядчик по экстерьерам (decks / fencing / siding / windows), Levittown PA + Bucks County + South Jersey. Перенесён из дизайна (`design/*.dc.html`) в Next.js.

---

## Соглашения проекта (справочно)
- **Next.js 14.2 App Router** + TypeScript. Tailwind подключён, но стилизация — **инлайновые `style={{}}` с `px`** (порт дизайна 1:1).
- Лендинг: `app/page.tsx` (+данные `lib/landing.ts`). Сервис-страницы `app/{decks,fencing,siding,windows}/page.tsx` — обёртки над `components/ServicePage.tsx` (данные `lib/services.ts`).
- **Адаптив** — в `app/globals.css`: классы `avi-*` на элементах + `@media`-override. Брейкпоинты: **1100** (сетки), **1024** (навбар→бургер), **960** (hero лендинга→стек), **820** (hero-split/паддинги), **640** (телефоны), **480** (мелкие).
- ⚠️ НЕ запускать `npm run build` при живом `npm run dev` (ломает `.next`). Проверять `npx tsc --noEmit`. Подробнее — `docs/DEV-NOTES.md`.

---

## 0. Адаптив под все размеры — ✅ СДЕЛАНО
- [x] Навбар + мобильное бургер-меню; выпадашки на React-state (не CSS-hover)
- [x] Hero лендинга (overlay → вертикальный стек ≤960)
- [x] How it works (4 шага) — 4→2→1
- [x] Статистика — 4 в ряд → 2×2 на планшете/телефоне
- [x] Bento проектов — 4→2→1 (отдельный класс `avi-bento`)
- [x] Why / Services / Reviews / Service-area / FAQ / Footer
- [x] Все блоки `ServicePage` (hero-split, projects, why, what-we-build, how-it-works 5 шагов, stats, reviews, faq, форма)
- [x] Заголовки секций сжимаются на телефоне (`avi-h2`)
- [ ] (косметика) Ужать вертикальные паддинги секций (78–88px) на телефоне
- [ ] (косметика) Пилюли городов на сервис-стр. — 2 в ряд на планшете

---

## 1. Реальные бизнес-данные (сейчас заглушки)
- [ ] Телефон — заменить фейк `(215) 555-0142` / `tel:2155550142` (в `Navbar`, `Footer`, `page.tsx`, `ServicePage`, обеих формах, JSON-LD)
- [ ] Email — подтвердить/заменить `aviexteriorsllc@gmail.com`
- [ ] Домен — подтвердить `https://aviexteriors.com` (`layout.tsx` metadataBase, `sitemap.ts`, `robots.ts`, canonical, JSON-LD)
- [ ] Лицензия — проверить `PA HIC #PA-148820`
- [ ] Адрес/гео — `Levittown, PA 19054`, `geo.position 40.1551;-74.8496`
- [ ] Часы — `Mon–Sat 7am–7pm`
- [ ] (рекомендация) Вынести контакты в один конфиг, чтобы менять в одном месте

## 2. Реальный контент вместо мок-данных
- [ ] Отзывы: `landingTestimonials` (3 шт.) + пер-сервисные в `lib/services.ts` — выдуманы
- [ ] Статистика лендинга: `5+ years`, `1,200+ projects`, `4.9★`, `12 towns`, hero «4.9 / 5+ years»
- [ ] Reviews-блок: `4.9`, `90+ verified reviews`
- [ ] Service-area карточка: `25+ towns`, `~30mi radius`
- [ ] Сервис-stats: decks `300+/25-yr`, fences `500+/Lifetime`, siding `700+/30-yr`, windows `1,200+`; везде `4.9★ / 100% in-house`
- [ ] ⚠️ Фейковый `aggregateRating 4.9 / reviewCount 90` в JSON-LD (в коде помечен как placeholder) — убрать до реальных отзывов (риск Google-санкций)
- [ ] Проекты: 5 в bento лендинга + 24 на сервис-стр. (выдуманные тайтлы/города/теги)

## 3. Изображения (все — CSS-заглушки)
Заменить `PhotoPlaceholder` на реальные фото через `next/image` (`alt`, `sizes`, размеры):
- [ ] Hero лендинга
- [ ] 4 фото услуг на лендинге
- [ ] 5 фото bento-проектов
- [ ] Hero-фото каждой сервис-стр. (4)
- [ ] 24 фото featured-проектов (6 × 4 услуги)

## 4. Карта
- [ ] Лендинг — реальной карты НЕТ (серый бокс «embedded map»), вставить
- [ ] Сервис-стр. — `MAP_EMBED_SRC` это generic-embed «Levittown PA 19054» без реального пина; заменить на точную точку/Embed API

## 5. Формы (нет бэкенда)
- [ ] Подключить endpoint (route handler → email/CRM); сейчас `handleSubmit` только `setSent(true)`
- [ ] Серверная валидация
- [ ] Антиспам (honeypot / captcha)
- [ ] Сообщения об ошибках + аналитика отправки

## 6. Битые ссылки `href="#"`
- [ ] Карточки проектов на сервис-стр. (24) и «Learn more →» — ведут в никуда (сделать страницы проектов или убрать ссылочность)
- [ ] Footer: «Privacy Policy» и «Terms» = `#`
- [ ] Лендинг «View full gallery →» (само-якорь) → реальная галерея

## 7. SEO-проход (по всем страницам и блокам)
- [ ] Прогнать каждую страницу SEO-скиллами/аудитом
- [ ] favicon.ico + apple-touch-icon + webmanifest (сейчас иконка = `logo.png` 338KB)
- [ ] OG-изображения 1200×630 (сейчас OG = логотип)
- [ ] Twitter cards
- [ ] Один `<h1>` на странице + корректная иерархия заголовков
- [ ] `alt` у будущих фото
- [ ] Убрать фейковый `aggregateRating` (дубль п.2)
- [ ] Проверить дубли title/description между сервисами
- [ ] Sitemap — добавить будущие страницы проектов
- [ ] _Уже есть:_ per-page metadata, canonical, OG, sitemap, robots, JSON-LD, `lang`, гео-мета

## 8. Производительность (проверить скорость)
- [ ] Пережать `logo.png` (338KB!) и `logo-light.png` (99KB); отдельный мелкий favicon
- [ ] Шрифты Google → `next/font` (убрать render-blocking `<link>`, меньше CLS)
- [ ] Реальные фото только через `next/image` (+`sizes`/`priority` для hero, lazy остальное)
- [ ] Прогнать Lighthouse / PageSpeed (mobile+desktop), Core Web Vitals (LCP/CLS/INP) в зелёной зоне
- [ ] Аналитика (GA4 / Plausible) + при необходимости cookie-согласие

## 9. Прочее перед сдачей
- [ ] Кросс-браузер + реальные устройства (iOS Safari, Android Chrome)
- [ ] a11y (фокус, контраст, aria, клавиатура для бургера/аккордеона/карусели)
- [ ] Кастомная 404
- [ ] Юр-страницы (Privacy / Terms); политика обработки данных формой
