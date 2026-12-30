# vikaspritam.dev

The source of [www.vikaspritam.dev](https://www.vikaspritam.dev), my portfolio. One page,
built with Next.js and Tailwind CSS.

- **The words are in one file.** Projects, links and text all come from
  [`lib/content.ts`](lib/content.ts), so changing the site rarely means touching a component.
- **Articles come from DEV.to**, refreshed at most once an hour. If DEV.to is down, visitors
  keep seeing the last good page. See [`lib/devto.ts`](lib/devto.ts).
- No CMS, no database and no environment variables.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Pushes to `main` deploy to the live site. Other branches get a preview.

Made by [Vikas Pritam (coldpacket)](https://www.vikaspritam.dev).
