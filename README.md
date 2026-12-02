# 🎄 Advent of Code - Bun Template

Welcome to the Advent of Code Bun Template! This repository provides a streamlined setup for participating in the Advent of Code challenges using [Bun](https://bun.sh), a fast JavaScript all-in-one toolkit.

## Why This Template is Useful

This template simplifies the process of tackling daily coding puzzles by providing a structured environment with essential tools and scripts. It allows you to quickly generate puzzle folders, fetch input data, and run your solutions with ease. Whether you're a seasoned coder or just starting, this template helps you focus on solving puzzles rather than setting up your development environment.

Key features include:

- **Easy Setup**: Clone the repository and get started with a single command.
- **Organized Structure**: Each puzzle is neatly organized into its own folder with all necessary files.
- **Convenient Scripts**: Run puzzles, watch for changes, lint, format, and typecheck.
- **Fast Tooling**: [Oxlint](https://oxc.rs/docs/guide/usage/linter) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) for linting and formatting, TypeScript 7 for type checking.
- **Customizable**: Adjust your session token and target year easily through environment variables.

Join the fun and challenge yourself with daily coding puzzles while enhancing your programming skills!

## 🚀 Quick Start

**1. Create your repository**

Click the "Use this template" button at the top of this repository to create your own copy. You can also [learn more about creating repositories from templates](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template#creating-a-repository-from-a-template).

**2. Clone your new repository**

```bash
git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name
```

**3. Install dependencies**

```bash
bun install
```

**4. Set up your environment**

```bash
cp .env.sample .env
```

**5. Fill in `.env`**

```bash
AOC_SESSION=your_session_token_here
AOC_CONTACT=you@example.com
# YEAR=2026  # optional, defaults to the current year
```

`AOC_CONTACT` is sent in the `User-Agent` header with your repo URL when fetching inputs, as the [r/adventofcode automation FAQ](https://www.reddit.com/r/adventofcode/wiki/faqs/automation) asks. The address you commit with is a good choice.

**🔑 Getting Your Session Token**

1. Visit [adventofcode.com](https://adventofcode.com)
2. Open your browser's Developer Tools:
   - Windows/Linux: Press `F12` or `Ctrl + Shift + I`
   - macOS: Press `Cmd + Option + I`
3. Navigate to the **Network** tab
4. Refresh the page
5. Click on any request to `adventofcode.com`
6. In the request details, find the **Cookies** section
7. Look for the `session` cookie and copy its value

> **Note**: Keep your session token private and never commit it to version control!

**6. Generate your first puzzle folder**

```bash
bun run aoc:generate --day 1             # current year (or YEAR)
bun run aoc:generate --day 1 --year 2025 # a specific year
```

The generator only creates files that are missing, so on a fresh clone it fetches your (gitignored) input without touching existing solutions.

**7. Start solving!**

```bash
bun run aoc 1            # Run once (current year)
bun run aoc 2025 1       # Run a specific year
bun run aoc:watch 2025 1 # Run with hot reload
```

## 📁 What You Get

When you generate a new puzzle, you'll get a folder with everything you need:

```
src/2026/1/
├── index.ts      # Main entry point
├── index.test.ts # Checks both parts against the example answers
├── parse.ts      # Turns the raw input into what both parts need
├── 1.ts          # Part one solution
├── 2.ts          # Part two solution
├── input.txt     # Your puzzle input (gitignored)
└── example.txt   # For example test cases
```

## 💡 Pro Tips

- Use `example.txt` to test your solution with the puzzle's example data
- Put the example answers in `expected` in `index.test.ts`, then run `bun test src/2026/1` (each test stays skipped until its answer is filled in)
- `bun run test:watch src/2026/1` re-runs the example tests on every save
- The template automatically measures execution time for each part
- Hot reload with `aoc:watch` makes testing iterations quick
- `bun run check` runs the typecheck, linter, format check, and tests (CI runs it too)
- `bun run format` and `bun run lint:fix` fix most issues automatically
- Install the recommended Oxc editor extension to format on save

## 🙏 Please Don't Publish Your Inputs

The [Advent of Code about page](https://adventofcode.com/about) asks that public repositories don't include the puzzle text or your inputs. `input.txt` is gitignored for that reason, so keep it that way.

Also be gentle with automated requests: the generator only downloads an input when it doesn't already exist locally.
