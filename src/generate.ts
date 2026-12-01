import { parseArgs } from 'node:util';
import { join } from 'node:path';
import { mkdir, rm } from 'node:fs/promises';
import { $ } from 'bun';

const TEMPLATE_URL = 'https://github.com/BraedenKilburn/aoc-bun';

// 1. Configuration & validation
const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    day: { type: 'string', short: 'd' },
    year: { type: 'string', short: 'y' },
  },
  strict: true,
});

const session = Bun.env.AOC_SESSION;
if (!session) throw new Error('Missing env var: AOC_SESSION');

const year = values.year ?? Bun.env.YEAR ?? String(new Date().getFullYear());
const day = values.day;
if (!day) throw new Error('Missing argument: --day <number>');

// No upper bound: the number of days per event changes, so let AoC's 404 decide.
if (!/^\d{4}$/.test(year)) throw new Error(`Invalid year: ${year}`);
if (!/^[1-9]\d?$/.test(day)) throw new Error(`Invalid day: ${day}`);

// 2. Paths
const rootDir = import.meta.dir;
const dayDir = join(rootDir, year, day);

// 3. User-Agent: the r/adventofcode automation FAQ asks scripts to identify
// themselves with a repo URL and a way to contact the maintainer.
function toHttpsUrl(remote: string): string {
  return remote.replace(/^git@([^:]+):/, 'https://$1/').replace(/\.git$/, '');
}

async function userAgent(): Promise<string> {
  const origin = (
    await $`git remote get-url origin`.cwd(rootDir).nothrow().quiet().text()
  ).trim();
  const repo = origin ? toHttpsUrl(origin) : TEMPLATE_URL;
  const contact = Bun.env.AOC_CONTACT;
  if (!contact) {
    console.warn('⚠️  AOC_CONTACT is not set; see .env.sample.');
    return repo;
  }
  return `${repo} by ${contact}`;
}

// 4. Data fetching
async function fetchInput(): Promise<string> {
  const response = await fetch(
    `https://adventofcode.com/${year}/day/${day}/input`,
    {
      headers: {
        cookie: `session=${session}`,
        'User-Agent': await userAgent(),
      },
    },
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        `Day ${day} not found for year ${year}. It may not be available yet.`,
      );
    }
    if ([400, 401, 403].includes(response.status)) {
      throw new Error('Authentication failed. Check your AOC_SESSION cookie.');
    }
    throw new Error(
      `Failed to fetch input: ${response.status} ${response.statusText}`,
    );
  }

  return response.text();
}

// 5. Execution: only create what's missing, so re-running on a fresh clone
// fetches the (gitignored) input without touching existing solutions.
console.log(`\n🎄 Scaffolding Day ${day}, ${year}...`);

const [solutionTemplate, indexTemplate, parseTemplate, testTemplate] =
  await Promise.all(
    ['solution', 'index', 'parse', 'test'].map((name) =>
      Bun.file(join(rootDir, `${name}.template.ts`)).text(),
    ),
  );

const files: Record<string, () => string | Promise<string>> = {
  'input.txt': async () => (await fetchInput()).trimEnd(),
  'example.txt': () => '',
  'index.ts': () => indexTemplate,
  'index.test.ts': () => testTemplate,
  'parse.ts': () => parseTemplate,
  '1.ts': () => solutionTemplate.replace('partNumber', 'partOne'),
  '2.ts': () => solutionTemplate.replace('partNumber', 'partTwo'),
};

const created: string[] = [];
try {
  await mkdir(dayDir, { recursive: true });
  for (const [name, content] of Object.entries(files)) {
    const path = join(dayDir, name);
    if (await Bun.file(path).exists()) {
      console.log(`⏭️  ${name} already exists, skipping`);
      continue;
    }
    await Bun.write(path, await content());
    created.push(path);
  }
  console.log(`✅ Ready: ${dayDir}`);
} catch (error) {
  console.error(
    `💥 Error: ${error instanceof Error ? error.message : String(error)}`,
  );
  // Roll back only what this run created
  await Promise.all(created.map((path) => rm(path, { force: true })));
  process.exit(1);
}
