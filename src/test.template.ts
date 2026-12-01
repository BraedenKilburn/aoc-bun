import { expect, test } from 'bun:test';
import partOne from './1';
import partTwo from './2';
import parse from './parse';
import example from './example.txt';

// Fill in the example answers from the puzzle to turn each test on.
const expected: {
  partOne?: ReturnType<typeof partOne>;
  partTwo?: ReturnType<typeof partTwo>;
} = {};

test.if(expected.partOne !== undefined)('part one (example)', () => {
  expect(partOne(parse(example))).toBe(expected.partOne!);
});

test.if(expected.partTwo !== undefined)('part two (example)', () => {
  expect(partTwo(parse(example))).toBe(expected.partTwo!);
});
