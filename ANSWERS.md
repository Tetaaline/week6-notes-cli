# Week 6 Day 5 — Answers

## 1. Anatomy quiz

This is the `package.json` from my Week 5 Day 3 Vite project (`week05-day3-es6-features`):

```json
{
  "name": "week05-day3-es6-features",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^8.4.0"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.5",
    "tailwindcss": "^4.3.5"
  }
}
```

### Fields

| Field | What it means |
| --- | --- |
| `name` | The project's name. It must be lowercase with no spaces. |
| `version` | The project's version. `0.0.0` means it has never been released. |
| `private` | `true` stops me from publishing it to npm by mistake. |
| `type` | `"module"` makes `.js` files use `import`/`export` (ES modules) instead of `require`. |
| `scripts.dev` | `npm run dev` starts the Vite development server with live reload. |
| `scripts.build` | `npm run build` makes the optimised files for production in `dist/`. |
| `scripts.preview` | `npm run preview` serves the built `dist/` folder so I can check it before deploying. |

### Dependencies

| Package | Type | What it does |
| --- | --- | --- |
| `vite` | devDependency | The dev server and build tool. It's only needed while developing and building, not in the browser. |
| `tailwindcss` | dependency | The Tailwind CSS framework that makes the utility classes. |
| `@tailwindcss/vite` | dependency | The plugin that connects Tailwind to Vite so it builds the CSS. |

**Dependencies vs devDependencies:** `dependencies` are packages the app needs when it runs, and `devDependencies` are only needed while developing or building. In my project Tailwind ended up in `dependencies` because I ran `npm install` without `-D`. Tailwind only runs at build time, so both Tailwind packages really belong in `devDependencies` (`npm install -D tailwindcss @tailwindcss/vite`), just like Vite. The built site still works either way, because the browser only gets the final CSS file.

## 2. Semver drills

A version is `MAJOR.MINOR.PATCH`. A major change can break things, a minor change adds features, and a patch fixes bugs.

| Range | Meaning | 1.2.3 | 1.2.9 | 1.3.0 | 1.9.9 | 2.0.0 |
| --- | --- | --- | --- | --- | --- | --- |
| `^1.2.3` | Any 1.x.x from 1.2.3 up (minor + patch updates) | ✅ | ✅ | ✅ | ✅ | ❌ |
| `~1.2.3` | Any 1.2.x from 1.2.3 up (patch updates only) | ✅ | ✅ | ❌ | ❌ | ❌ |
| `1.2.3` | Exactly this version | ✅ | ❌ | ❌ | ❌ | ❌ |
| `>=1.3.0` | 1.3.0 or anything newer, even major versions | ❌ | ❌ | ✅ | ✅ | ✅ |

## 3. Package evaluation: moment vs dayjs vs date-fns

Numbers checked on 7 December 2026 (weekly downloads from npm, sizes from bundlephobia):

| | moment | dayjs | date-fns |
| --- | --- | --- | --- |
| Weekly downloads | ~54 million | ~123 million | ~130 million |
| Size (minified + gzipped) | ~20 KB | ~3 KB | ~17 KB if you import everything; much less if you import only the functions you use |
| Latest version | 2.31.0 | 1.11.23 | 4.4.0 |
| Maintenance | In "maintenance mode": the team says not to use it in new projects. Objects can be changed (mutable). | Actively maintained, immutable, almost the same API as moment | Actively maintained, separate small functions, works well with tree-shaking |

**My choice for a small app: dayjs.** It is tiny (about 3 KB), easy to read, and if I have seen moment code it looks almost the same. If I only needed one or two functions, date-fns would also be a good choice because I can import just those functions.

**Could `Intl.DateTimeFormat` replace them?** For showing dates nicely, yes. It's built into the browser and Node, so it adds 0 KB, and it handles languages and time zones, for example `new Intl.DateTimeFormat("en-RW", { dateStyle: "long" }).format(new Date())`. But it only formats dates. For date maths (adding days, the difference between two dates) or parsing many formats, a library is still easier.

## 4. Audit of my Week 5 Vite project

Commands I ran in Git Bash:

```bash
cd ~/Documents/classwork/week05-day3-es6-features
npm outdated
npm audit
```

### npm outdated

```
(paste the output here)
```

### npm audit

```
(paste the output here)
```

What it means: (write one or two sentences: are there updates or vulnerabilities, and what would you do?)
