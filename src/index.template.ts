import partOne from './1';
import partTwo from './2';
import parse from './parse';

// With Bun, text files can be imported as strings.
// Start with the example, then switch to your real input.
import input from './example.txt';
// import input from './input.txt';

const inputArray = parse(input);

const start = performance.now();

const one = partOne(inputArray);

const lap = performance.now();

const two = partTwo(inputArray);

const end = performance.now();

console.log(`🎄 Part One: ${one}`);
console.log(`🎄 Part Two: ${two}`);

console.log(`⏰ The script took ${end - start}ms to run.`);
console.log(`⏰ Part one took ${lap - start}ms to run.`);
console.log(`⏰ Part two took ${end - lap}ms to run.`);
