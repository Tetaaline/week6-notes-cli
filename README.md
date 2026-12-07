# From script to CLI package

Class session: Week 6, Day 5 (Friday): npm Packages, package.json & Semantic Versioning

## What it does

The `notes.js` script from Week 6 Day 4 turned into an npm package called **notes-cli**, which installs a `notes` command:

- `package.json` has `type`, `bin` (`notes` → `./bin/notes.js`), `engines` and the scripts `start`, `dev` and `format`.
- `bin/notes.js` starts with the `#!/usr/bin/env node` shebang so it can run as a command.
- **chalk** (a dependency) colours the output: green for success, red for errors and dim for hints.
- **prettier** (a devDependency) formats the code with `npm run format`.

The written answers (package.json anatomy, semver, package comparison, audit) are in [ANSWERS.md](ANSWERS.md).

## How to run

```bash
npm install
npm start -- list           # runs bin/notes.js
npm run dev                 # reruns "list" whenever the file changes
npm run format              # formats the code with prettier
```

### Use `notes` from any folder (npm link)

```bash
cd ~/Documents/classwork/week6-notes-cli
npm install
npm link

cd ~
notes add "Revise semver"
notes list
notes remove 1
notes clear
```

To remove the global command later: `npm unlink -g notes-cli`

## Author

Teta Aline
