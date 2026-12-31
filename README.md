# neuralbytes.net

Source for [neuralbytes.net](https://neuralbytes.net), the website of NeuralBytes. NeuralBytes has wrapped up, so the site thanks its followers, links to [arav.pro](https://arav.pro), and keeps the original site as an archive.

| Route | Content |
| --- | --- |
| `/` | Farewell page |
| `/old` | The original NeuralBytes site, with its subscribe and contact forms disabled |

The app also generates its social share images, sitemap, `robots.txt`, web app manifest and JSON-LD.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Vercel hosting and Vercel Web Analytics
- Playwright and axe-core for browser tests, oxlint for linting

## Development

You need Node.js 26.x and pnpm 11.29.2. No environment variables are required.

```sh
pnpm install
pnpm dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm typecheck` | Generate Next.js route types, then run `tsc` |
| `pnpm lint` | Run oxlint; warnings fail |
| `pnpm test` | Build, then run the Playwright tests in Chromium and WebKit |

Before the first test run, install the browsers:

```sh
pnpm exec playwright install chromium webkit
```

The tests start their own server on port 3178.

`pnpm test` prints the result of the static 404 check in `tests/not-found.test.mjs` but does not fail on it. To enforce it, build first and run it directly:

```sh
node --test tests/not-found.test.mjs
```

## License

[MIT](LICENSE). The bundled Manrope font files are under the [SIL Open Font License 1.1](lib/og/fonts/OFL.txt).
