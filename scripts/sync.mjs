// Imports the documentation that the products ship, at the revisions `sources.json` pins, and writes it as
// pages of this site. The pages it writes are committed and never edited by hand: change the source, move the
// pin, and run `npm run sync`.
//
// Workspace command pages also carry the command's `--help`, read through `winter run workspace <version>`, so
// the `winter` launcher has to be on PATH. A checkout can stand in for a clone:
// SYNC_WORKSPACE_DIR, SYNC_FLEET_DIR.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, posix } from 'node:path';

const DOCS = 'src/content/docs';
const sources = JSON.parse(readFileSync('sources.json', 'utf8'));
// The products' own text names the program; a reader of this site runs it through the launcher. Each page says so,
// because a reader who searched for a command sees no other.
const PROGRAM_NOTE =
	'Type `winter workspace` where this page says `winter-workspace`, which is the program it runs.\n\n';
const scratch = mkdtempSync(join(tmpdir(), 'winter-docs-sync-'));

/** The files of a product at its pinned revision. */
function checkout(name) {
	const { repo, ref } = sources[name];
	let dir = process.env[`SYNC_${name.toUpperCase()}_DIR`];
	if (!dir) {
		dir = join(scratch, name);
		execFileSync('git', ['clone', '--quiet', '-c', 'advice.detachedHead=false', '--depth', '1', '--branch', ref, `${repo}.git`, dir]);
	}
	const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', maxBuffer: 2 ** 28 });
	return {
		...sources[name],
		read: (path) => git('show', `${ref}:${path}`),
		list: (path) => git('ls-tree', '-r', '--name-only', ref, '--', path).split('\n').filter(Boolean),
	};
}

const routes = new Map();
function write(path, { title, description, source, sidebar, body }) {
	const frontmatter = [
		'---',
		`title: ${JSON.stringify(title)}`,
		description && `description: ${JSON.stringify(description)}`,
		`editUrl: ${JSON.stringify(source)}`,
		sidebar && `sidebar:\n${Object.entries(sidebar).map(([key, value]) => `  ${key}: ${JSON.stringify(value)}`).join('\n')}`,
		'---',
	].filter(Boolean);
	// Starlight serves `x/index.md` and `x.md` at one route, and silently keeps only one of them.
	const route = path.replace(/\.md$/, '').replace(/\/index$/, '');
	if (routes.has(route)) throw new Error(`${path} and ${routes.get(route)} would be one page`);
	routes.set(route, path);
	const file = join(DOCS, path);
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(file, `${frontmatter.join('\n')}\n\n${body.trim()}\n`);
}

function reset(path) {
	rmSync(join(DOCS, path), { recursive: true, force: true });
}

/** `edit` applied to the text of `markdown` outside fenced code. */
function outsideFences(markdown, edit) {
	return markdown
		.split(/(^```[\s\S]*?^```$)/m)
		.map((part, index) => (index % 2 ? part : edit(part)))
		.join('');
}

function frontmatterOf(text) {
	const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
	const value = (key) => head.match(new RegExp(`^${key}: (.*)$`, 'm'))?.[1];
	const links = head.match(/^links:\n((?: +- .*\n?)*)/m)?.[1].match(/- .*/g)?.map((line) => line.slice(2)) ?? [];
	return { value, links, body };
}

const cell = (text) => String(text).replace(/\s*\n\s*/g, ' ').replaceAll('|', '\\|');
/** Prose from a command's help: placeholders such as <env> are text there, never markup. */
const prose = (text) =>
	text.replace(
		/(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)|[<*]/g,
		(match, ticks) => (ticks ? match : match === '<' ? '&lt;' : '\\*'),
	);

// ---- Winter Workspace: the `context` topics and the command help ----

function workspace() {
	const root = 'crates/core/topics';
	const product = checkout('workspace');
	const topics = product.list(root).map((path) => ({ path, ...frontmatterOf(product.read(path)) }));
	// A command named `index` would take the route of its group's own page.
	const route = (id) => (id === 'root' ? 'index' : id.replace(/([^/]+)\/index$/, '$1/$1-index'));
	const page = (id) => `/workspace/reference/${id === 'root' ? '' : `${route(id)}/`}`;
	const ids = new Set(topics.map((topic) => topic.value('id')));

	const winter = (...args) =>
		spawnSync('winter', ['run', 'workspace', product.version, '--', ...args], { encoding: 'utf8' });
	if (winter('--version').status !== 0) {
		throw new Error('the `winter` launcher cannot run the pinned Workspace release');
	}
	const help = (id) => {
		const result = winter('help', ...id.split('/'));
		if (result.status === 0) return result.stdout.trim();
		// A topic that is no command, such as a guide, is refused in these words; anything else is a failure.
		if (result.stderr?.includes('unknown command')) return null;
		throw new Error(`no help for ${id}: ${result.error ?? result.stderr}`);
	};

	reset('workspace/reference');
	for (const { path, value, body } of topics) {
		const id = value('id');
		const linked = outsideFences(body, (text) =>
			text.replace(/`winter-workspace context(?: ([a-z][a-z0-9/-]*))?`/g, (span, topic = 'root') =>
				ids.has(topic) && topic !== id ? `[${span}](${page(topic)})` : span
			));
		const usage = id === 'root' ? null : help(id);
		const command = usage !== null;
		write(`workspace/reference/${route(id)}.md`, {
			title: id === 'root' ? 'Command reference' : command ? `winter workspace ${id.replaceAll('/', ' ')}` : value('title'),
			description: value('title'),
			source: `${product.repo}/blob/${product.ref}/${path}`,
			sidebar: { label: id === 'root' ? 'Overview' : command ? id.replaceAll('/', ' ') : value('title') },
			body: `${PROGRAM_NOTE}${linked.trim()}\n${command ? `\n## Help\n\n\`\`\`text\n${usage}\n\`\`\`\n` : ''}`,
		});
	}

	reset('workspace/demos');
	for (const path of product.list('docs/demos')) {
		const [, video, title, body] = product.read(path).match(/^(https:\S+)\n\n# (.*)\n([\s\S]*)$/);
		write(`workspace/demos/${posix.basename(path)}`, {
			title,
			source: `${product.repo}/blob/${product.ref}/${path}`,
			body: `<video controls preload="metadata" src="${video}" style="width: 100%"></video>\n\n${
				rewriteLinks(body, path, product, new Map())
			}`,
		});
	}
	return topics.length;
}

/** Relative links of the document at `path`: to a page of this site when the target is one, else to the repository. */
function rewriteLinks(markdown, path, product, pages) {
	return outsideFences(markdown, (text) =>
		text.replace(/\]\((?!https?:|#|mailto:)([^)\s#]+)(#[^)\s]*)?\)/g, (_, target, anchor = '') => {
			const resolved = posix.normalize(posix.join(posix.dirname(path), target));
			const page = pages.get(resolved);
			if (page) return `](${page}${anchor})`;
			const kind = resolved.endsWith('/') ? 'tree' : 'blob';
			return `](${product.repo}/${kind}/${product.ref}/${resolved}${anchor})`;
		}));
}

// ---- Winter Fleet: the clients' `context` topics, the operator documentation, and the contracts ----

function fleet() {
	const product = checkout('fleet');
	const topicRoot = 'projects/fleet-cli-core/context/topics';
	const topicFiles = product.list(topicRoot);
	const topicId = (path) => path.slice(topicRoot.length + 1).replace(/\.md$/, '').replace(/(^|\/)index$/, '');
	const topicPage = (id) => `/fleet/guide/${id ? `${id}/` : ''}`;

	// Contributor documentation stays in the repository, and so does the overview, whose pictures are not imported:
	// this site's own concepts page covers it.
	const skipped = new Set(['docs/index.md', 'docs/ci.md', 'docs/overview.md']);
	const documents = product
		.list('docs')
		.filter((path) => /^docs\/([^/]+|deployment\/.*)\.md$/.test(path) && !skipped.has(path));
	const slug = (path) => path.replace(/^docs\//, '').replace(/\.md$/, '');
	// `deployment.md` and `chunk-operations.md` are the hubs of the directories they are named after.
	const documentPage = (path) => `/fleet/operate/${slug(path)}/`;

	const pages = new Map([
		...topicFiles.map((path) => [path, topicPage(topicId(path))]),
		...documents.map((path) => [path, documentPage(path)]),
	]);
	const source = (path) => `${product.repo}/blob/${product.ref}/${path}`;

	const topics = new Map(topicFiles.map((path) => [topicId(path), { path, ...frontmatterOf(product.read(path)) }]));
	reset('fleet/guide');
	for (const [id, { path, value, links, body }] of topics) {
		const related = links.map((link) => {
			const target = topics.get(link);
			return `- [${target.value('title')}](${topicPage(link)}): ${target.value('when_to_read').replace(/^W/, 'w')}`;
		});
		const text = rewriteLinks(body, path, product, pages)
			.replace(/^# .*\n/m, '')
			.replace(/^<!-- context-example.*-->\n\n?/gm, '');
		const nested = topicFiles.some((other) => topicId(other).startsWith(`${id}/`)) && id;
		write(`fleet/guide/${id ? (nested ? `${id}/index` : id) : 'index'}.md`, {
			title: value('title'),
			description: value('when_to_read'),
			source: source(path),
			sidebar: { label: id ? value('title') : 'Overview' },
			body: `${text.trim()}\n${related.length ? `\n## Related topics\n\n${related.join('\n')}\n` : ''}`,
		});
	}

	reset('fleet/operate');
	for (const path of documents) {
		const text = product.read(path);
		const title = text.match(/^# (.*)$/m)[1].replaceAll('`', '');
		write(`fleet/operate/${slug(path)}.md`, {
			title,
			source: source(path),
			body: rewriteLinks(text.replace(/^# .*\n/m, ''), path, product, pages),
		});
	}

	reset('fleet/reference');
	const commands = {
		hub: { file: 'contracts/cli/hub.json', name: 'winter hub' },
		runner: { file: 'contracts/cli/runner.json', name: 'winter runner' },
		service: { file: 'contracts/cli/winter-fleet.json', name: 'winter-fleet' },
	};
	for (const [role, { file, name }] of Object.entries(commands)) {
		const contract = JSON.parse(product.read(file));
		const groups = Object.entries(contract.commands)
			.map(([word, command]) => [word, flatten(command, role !== 'service')])
			.filter(([, list]) => list.length);
		// The Hub client has a page for each command group; the other two fit on one page each.
		if (role === 'hub') {
			for (const [word, list] of groups) {
				write(`fleet/reference/hub/${word}.md`, {
					title: `${name} ${word}`,
					source: source(file),
					sidebar: { label: word },
					body: list.map((command) => describe(command, '##')).join('\n\n'),
				});
			}
		} else {
			write(`fleet/reference/${role === 'service' ? 'winter-fleet' : role}.md`, {
				title: `${name} commands`,
				source: source(file),
				sidebar: { label: name },
				body: groups.flatMap(([, list]) => list).map((command) => describe(command, '##')).join('\n\n'),
			});
		}
	}

	for (
		const [file, page, title, settings] of [
			['contracts/config/hub.json', 'hub-config', 'winter-hub.toml keys', 'hub-settings'],
			['contracts/config/host.json', 'host-config', 'winter-host.toml keys', 'runner-settings'],
		]
	) {
		const { keys } = JSON.parse(product.read(file));
		// The keys of a deprecated table are not marked themselves.
		const retired = keys.filter((key) => key.deprecated).map((key) => key.path);
		const deprecated = ({ path }) =>
			retired.some((table) => path === table || path.startsWith(`${table}.`) || path.startsWith(`${table}[].`));
		const values = keys.filter((key) => key.lifetime && !deprecated(key));
		const old = keys.filter(deprecated);
		const code = (value) => (value === null || value === undefined ? '' : `\`${cell(JSON.stringify(value))}\``);
		write(`fleet/reference/${page}.md`, {
			title,
			source: source(file),
			body: [
				`Every key the file may hold. [${settings === 'hub-settings' ? 'Hub settings' : 'Runner settings'}](/fleet/operate/deployment/${settings}/) explains what the operational ones do.`,
				'**Takes effect** says when a changed value is used: `pass` on the next pass of the loop that reads it, `session` when the next worker session starts, `boot` when the daemon restarts, and `immutable` never, because the value is fixed when the thing it belongs to is created.',
				`| Key | Type | Default | Takes effect | Environment |\n| --- | --- | --- | --- | --- |\n${
					values.map((key) =>
						`| \`${key.path}\`${key.required ? ' (required)' : ''} | ${cell(key.type)} | ${code(key.default)} | ${key.lifetime} | ${key.env ? `\`${key.env}\`` : ''} |`
					).join('\n')
				}`,
				old.length
				&& `## Deprecated keys\n\nStill read, and to be removed.\n\n| Key | Replaced by |\n| --- | --- |\n${
					old.map((key) => `| \`${key.path}\` | ${key.replaced_by ? prose(cell(key.replaced_by)) : ''} |`).join('\n')
				}`,
			].filter(Boolean).join('\n\n'),
		});
	}
	return topics.size + documents.length;
}

/** The commands at and below `command`; under `client`, only those the native client has. */
function flatten(command, client) {
	if (command.commands) return Object.values(command.commands).flatMap((child) => flatten(child, client));
	if (command.hidden) return [];
	if (!client) return [command];
	// The contract is that of the Python clients. A command the native client has carries a notice naming its
	// own path there; one without a notice belongs to `winter-fleet`, and another path names a rename.
	const path = `winter ${command.path}`;
	return command.short_help?.includes(`\`${path}\``) ? [{ ...command, path }] : [];
}

/** How a value is named where the contract's own type name says less than a reader needs. */
const VALUES = { 'integer range': 'integer', float: 'number', list: 'text', _key: 'text', _slug: 'slug' };

function describe({ path, help, params }, heading) {
	const shown = params.filter((param) => !param.hidden);
	const placeholder = (param) => (param.required ? `<${param.name}>` : `[${param.name}]`);
	const args = shown.filter((param) => param.kind === 'argument');
	const options = shown.filter((param) => param.kind === 'option' && !param.opts.includes('--help'));
	const usage = [path, ...options.length ? ['[OPTIONS]'] : [], ...args.map(placeholder)].join(' ');
	const table = options.map((option) => {
		const value = option.type === 'boolean' ? '' : ` <${VALUES[option.type] ?? option.type}>`;
		const names = [...option.opts, ...option.secondary_opts].map((name) => `\`${name}${value}\``).join(', ');
		return `| ${names}${option.required ? ' (required)' : ''} | ${prose(cell(option.help ?? ''))}${option.type === 'choice' ? ' `--help` lists the choices.' : ''} |`;
	});
	return [
		`${heading} \`${path}\``,
		prose(help ?? ''),
		`\`\`\`text\n${usage}\n\`\`\``,
		table.length && `| Option | Description |\n| --- | --- |\n${table.join('\n')}`,
	].filter(Boolean).join('\n\n');
}

try {
	const only = process.argv[2];
	if (!only || only === 'workspace') console.log(`workspace ${sources.workspace.ref}: ${workspace()} topics`);
	if (!only || only === 'fleet') console.log(`fleet ${sources.fleet.ref}: ${fleet()} documents`);
} finally {
	rmSync(scratch, { recursive: true, force: true });
}
