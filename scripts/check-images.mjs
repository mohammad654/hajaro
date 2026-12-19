// Checks the photos in images/ and public/images/ against the code (part of `npm run verify`):
// every path used in src/ exists, every file is used, and every large photo has its phone copy.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const IMAGE = /images\/[\w/.-]+\.(?:webp|avif|jpe?g|png|svg)/g;

const files = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

/** Where the build takes a published path from: see "assets" in angular.json. */
const sourceOf = (path) =>
  path.startsWith('images/home/') ? path.replace('/home/', '/') : join('public', path);
/** The phone copy NgOptimizedImage asks for: see core/config/photo-loader.ts. */
const phoneCopyOf = (file) => file.replace('-large.webp', '.webp');

const used = new Set(
  files('src')
    .filter((file) => /\.(ts|html|scss)$/.test(file))
    .flatMap((file) => readFileSync(file, 'utf8').match(IMAGE) ?? [])
    .map(sourceOf)
    .flatMap((file) => [file, phoneCopyOf(file)]),
);

const problems = [
  ...[...used].filter((file) => !existsSync(file)).map((file) => `missing: ${file}`),
  ...[...files('images'), ...files(join('public', 'images'))]
    .filter((file) => !used.has(file))
    .map((file) => `not used: ${file}`),
];

if (problems.length) {
  console.error(`Image check failed:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Image check passed: ${used.size} files.`);
