// Turn the raw puzzle text into whatever shape both parts need.
// Shared by index.ts and index.test.ts so they always parse the same way.
export default function parse(input: string): string[] {
  return input.split('\n');
}
