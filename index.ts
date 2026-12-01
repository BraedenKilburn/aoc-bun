import { parseArgs } from 'node:util';

const { positionals } = parseArgs({
  args: Bun.argv.slice(2),
  strict: true,
  allowPositionals: true,
});

// `aoc <day>` uses YEAR (or the current year); `aoc <year> <day>` is explicit.
const [year, day] =
  positionals.length === 1
    ? [Bun.env.YEAR ?? String(new Date().getFullYear()), positionals[0]]
    : positionals;

if (!year || !day) {
  console.error('Usage: bun run aoc [year] <day>');
  console.error('Example: bun run aoc 2026 1');
  process.exit(1);
}

await import(`./src/${year}/${day}/index.ts`);
