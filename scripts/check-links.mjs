// Checks every internal link and anchor of the built site.
// Usage: node scripts/check-links.mjs [dist directory] [base path]
// Both default to where the build puts the site: DOCS_OUT and DOCS_BASE.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const [dist = process.env.DOCS_OUT ?? 'dist', basePath = process.env.DOCS_BASE ?? '/winter-docs'] = process.argv.slice(2);
const base = basePath.replace(/\/$/, '');
const pages = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith('.html'));
if (!pages.length) throw new Error(`no pages in ${dist}: build the site first`);
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
const html = new Map(pages.map((page) => [page, readFileSync(join(dist, page), 'utf8')]));
const ids = new Map();
const idsOf = (page) => {
	if (!ids.has(page)) {
		ids.set(page, new Set([...html.get(page).matchAll(/\sid="([^"]+)"/g)].map((match) => decode(match[1]))));
	}
	return ids.get(page);
};

const broken = [];
let checked = 0;
for (const page of pages) {
	const url = new URL(`http://site${base}/${page.replace(/index\.html$/, '')}`);
	const links = [
		...html.get(page).matchAll(/<(?:a|img|link|script|source)\b[^>]*?\s(?:href|src)="([^"]*)"/g),
		...html.get(page).matchAll(/http-equiv="refresh" content="\d+;\s*url=([^"]*)"/g),
	];
	for (const [, raw] of links) {
		// Help text holds placeholders such as `http://HOST:PORT`, which are no address at all.
		if (!URL.canParse(decode(raw), url)) continue;
		const target = new URL(decode(raw), url);
		if (target.host !== 'site') continue;
		checked += 1;
		const path = decodeURIComponent(target.pathname);
		const local = path.startsWith(`${base}/`) || path === base ? path.slice(base.length + 1) : null;
		let file = local === null ? null : join(dist, local);
		if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
		if (!file || !existsSync(file)) {
			broken.push(`${page}: ${raw}`);
		} else if (target.hash && file.endsWith('.html')) {
			const id = decodeURIComponent(target.hash.slice(1));
			const key = file.slice(join(dist, '/').length);
			if (id !== '_top' && !idsOf(key).has(id)) broken.push(`${page}: ${raw} (no such anchor)`);
		}
	}
}

for (const line of new Set(broken)) console.error(line);
console.log(`${checked} internal links on ${pages.length} pages, ${new Set(broken).size} broken`);
process.exit(broken.length ? 1 : 0);
