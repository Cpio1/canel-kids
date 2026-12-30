# «Сәнел» — сайт ясли-детского сада

Одностраничный сайт (KZ / RU) на Next.js + TypeScript + Tailwind CSS + Framer Motion. Статический экспорт, backend не нужен.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в папку out/
npm run typecheck
```

## Где что менять

| Что | Файл |
|---|---|
| Телефон, WhatsApp, Instagram, режим работы, ссылка 2GIS, адрес сайта | `src/config/site.ts` |
| **Ссылка на документы** (папка Google Drive) | `src/config/documents.ts` |
| Все тексты KZ / RU | `src/i18n/translations.ts` |
| Иллюстрации | `public/images/` (список размеров — `src/data/images.ts`) |

Язык по умолчанию — казахский. Выбор пользователя сохраняется в `localStorage` (`sanel-lang`). Автоопределения по браузеру нет.

## Галерея

Положите фото (`.jpg .jpeg .png .webp .avif .gif`) и видео (`.mp4 .webm .mov .m4v`) в `public/gallery/` и пересоберите сайт.
Файлы показываются по имени (`01.jpg`, `02.jpg`, `03.mp4` …). Пока папка пуста — выводится заглушка «Фотографии скоро появятся».
Рекомендуется заранее уменьшить фото до ~1600 px по длинной стороне и сохранить в WebP/JPEG (≈200–400 KB).

## Публикация

### Vercel
Импортируйте репозиторий — настройки уже в `vercel.json`. Переменные окружения не нужны.
Собственный домен: Vercel → Project → Settings → Domains. Затем укажите адрес в `NEXT_PUBLIC_SITE_URL` (для SEO).

### GitHub Pages
1. Settings → Pages → Source: **GitHub Actions**.
2. Пуш в `main` запускает `.github/workflows/deploy.yml`.
3. Сайт открывается по адресу https://canelsad.edu.kz (домен задан в Settings → Pages → Custom domain).

Сайт собирается для корня домена, без `basePath`, поэтому по адресу `<user>.github.io/<repo>/` без подключённого домена стили не загрузятся.
При смене домена обновите `NEXT_PUBLIC_SITE_URL` в `.github/workflows/deploy.yml` и `url` в `src/config/site.ts`.

## Изображения

Фигурки персонажей созданы для сайта с помощью ImageGen. Остальные иллюстрации и фото — CC0 (общественное достояние). Все файлы хранятся локально. Источники указаны в `CREDITS.md`.
Фото блюд — иллюстративные, не являются фотографиями «Сәнел». Реальные фото сада добавляются в галерею.
