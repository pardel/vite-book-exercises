# The Northern Heights Line: exercises

The exercises for **The Northern Heights Line**, a hands-on course in **Vite**, **Vitest** and **Vite+** for programmers who want to use their build tools with understanding and, just as much, to judge tooling code they did not write.

**Read the book:** <https://pardel.github.io/vite-book/>

The book is where the lessons are. This repository is where you do the work: 112 exercises, a check for each, and a signal box that shows how far you have got.

## Start

You need Node.js 22.12 or newer, and git.

```bash
git clone https://github.com/pardel/vite-book-exercises.git
```

```bash
cd vite-book-exercises
```

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
npm run signals
```

The Playwright step downloads the browser that Chapter 15's tests run in. `npm run signals` shows every exercise and whether it passes: the signal box. Then open the book at [Setup](https://pardel.github.io/vite-book/setup) and follow along.

| Command | What it does |
|---|---|
| `npm run signals` | Show every exercise, red or green |
| `npm run next` | Check the first exercise that is still red |
| `npm run check 1.2` | Check one exercise |
| `npm run hint` | One more hint for the next exercise (`npm run hint 1.2` for a given one) |
| `npm run solution 1.2` | Print a reference solution |
| `npm run yard 1.2` | Open an exercise in Vite's dev server |

## How it is organised

There are 33 chapters in seven parts. Each chapter is a 30 to 45 minute session: a lesson in the book, three or four exercises here, and one patch from PORTER, the railway's AI assistant, to review in the book and fix here.

| Part | Chapters | Subject |
|---|---|---|
| 1. The shunting yard | 1 to 5 | Vite's dev server |
| 2. The mainline | 6 to 10 | Production builds |
| 3. The signal box | 11 to 16 | Testing with Vitest |
| 4. The engine shed | 17 to 20 | Writing plugins |
| 5. The control room | 21 to 25 | Vite+ |
| 6. Other gauges | 26 to 29 | SSR, environments and VitePress |
| 7. Opening day | 30 to 33 | Performance, upgrades and the capstone |

The checks do not read your code for the right words. They run real Vite builds and real dev servers against each exercise, through Vite's JavaScript API, and look at what comes out: the files in the build, what the dev server sends the browser, and whether a save is a hot update or a full reload. In Part 3 you write the tests, and the checks change the code under test to find out whether your tests notice.

| Path | Contents |
|---|---|
| `exercises/chNN/eNN-name/` | One small Vite project per exercise: the files you edit |
| `checks/chNN/` | The Vitest checks that decide whether an exercise is done |
| `checks/support/rail.ts` | Helpers the checks share: builds, dev servers, hot updates |
| `solutions/chNN/` | Reference solutions: only the files that change |
| `signal/` | The signal box, and `manifest.json`, which lists every part, chapter, exercise and hint |
| `scripts/verify.mjs` | Checks the course itself: every exercise fails unsolved and passes solved |

## Versions

Everything is pinned to exact versions in `package.json`, and the book's output was produced with them: Vite 8.4.1, Vitest 5.1.2, Vite+ 1.9.0 and VitePress 2.0.0-alpha.21. If you use other versions, most of the course still applies, but hashes, messages and some defaults will differ.

## Checking the course

For people changing the course, not for people taking it:

```bash
npm run verify
```

This copies every exercise, checks that its check fails as shipped, applies the reference solution and checks that it then passes. Run it on a fresh clone, not on one where you have been doing the exercises. CI runs it on every push.

The book shows code from this repository, and its sidebar and timetable come from `signal/manifest.json`. If something is wrong, please open an issue.

## Licence

[MIT](LICENSE).
