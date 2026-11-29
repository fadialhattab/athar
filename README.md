# أثر — حِرف تُصنع على مهل

متجر عربي تجريبي لعرض القطع الحرفية، مبني بـ React وVite وTypeScript. تتضمن الواجهة RTL بحثًا وتصفية وسلة عرض لا تنفّذ عمليات دفع.

## تشغيل محلي

```sh
pnpm install --frozen-lockfile
pnpm dev:static
```

تظل معلومات القالب أدناه مفيدة لتطوير التطبيق عبر Manus:

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.

## GitHub Pages

يُنشر الموقع تلقائيًا من فرع `main` عبر GitHub Actions. يبني الإجراء نسخة الموقع مع قاعدة `/athar/` وينشر محتويات `dist/public`. يمكن تشغيل workflow **Deploy to GitHub Pages** يدويًا من تبويب Actions.

```sh
GITHUB_PAGES=true pnpm build:static
```

لمعاينة ناتج البناء محليًا:

```sh
pnpm dlx vite preview --host 0.0.0.0
```
