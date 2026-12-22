// @ts-check
import { readFileSync } from 'node:fs';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLlmsTxt from 'starlight-llms-txt';
import { rehypeBaseLinks } from './src/plugins/base-links.mjs';

// Where the site is served. Everything else is written without knowing it, so moving the site changes only
// these: DOCS_SITE is the origin, DOCS_BASE the path under it, and DOCS_OUT the directory the pages are
// built into (a host that serves `dist` at the root of a domain takes `dist/docs` for the base `/docs`).
const site = process.env.DOCS_SITE ?? 'https://paul-gross.github.io';
const base = process.env.DOCS_BASE ?? '/winter-docs';
const outDir = process.env.DOCS_OUT ?? './dist';

const { workspace, fleet } = JSON.parse(readFileSync(new URL('./sources.json', import.meta.url), 'utf8'));

// Paths the Python CLI's documentation, and pages kept from that time, had before this layout.
const moved = {
	'getting-started': 'legacy/getting-started',
	'getting-started/quick-start': 'legacy/getting-started/quick-start',
	'getting-started/glossary': 'legacy/getting-started/glossary',
	operations: 'legacy/operations',
	'operations/feature-environments': 'legacy/operations/feature-environments',
	'operations/polyrepo-git': 'legacy/operations/polyrepo-git',
	'operations/provisioning': 'legacy/operations/provisioning',
	'operations/services': 'legacy/operations/services',
	'operations/nested-workspaces': 'legacy/operations/nested-workspaces',
	'cli-reference': 'legacy/cli-reference',
	'cli-reference/workspace-lifecycle': 'legacy/cli-reference/workspace-lifecycle',
	'cli-reference/polyrepo-sync': 'legacy/cli-reference/polyrepo-sync',
	'cli-reference/repo-ext': 'legacy/cli-reference/repo-ext',
	'cli-reference/environment-runtime': 'legacy/cli-reference/environment-runtime',
	'cli-reference/diagnostics': 'legacy/cli-reference/diagnostics',
	'cli-reference/dashboard': 'legacy/cli-reference/dashboard',
	'cli-reference/global-reference': 'legacy/cli-reference/global-reference',
	'cli-reference/config': 'legacy/cli-reference/config',
	extensions: 'legacy/extensions',
	'extensions/winter-product': 'legacy/extensions/winter-product',
	'extensions/winter-service-tmux': 'legacy/extensions/winter-service-tmux',
	'extensions/winter-service-docker': 'legacy/extensions/winter-service-docker',
	'extensions/winter-service-process-compose': 'legacy/extensions/winter-service-process-compose',
	'extensions/winter-github': 'ecosystem/winter-github',
	'related-projects': 'ecosystem',
	'related-projects/winter-nvim': 'ecosystem/winter-nvim',
	examples: 'ecosystem',
	'examples/winter-workflow': 'ecosystem/winter-workflow',
	'examples/winter-context': 'ecosystem/winter-context',
	'examples/winter-workspace': 'legacy/winter-workspace',
	'tui-plugins': 'legacy/tui-plugins',
	'tui-plugins/authoring': 'legacy/tui-plugins/authoring',
	'tui-plugins/examples': 'legacy/tui-plugins/examples',
};

/** @param {string} label @param {string} directory */
const all = (label, directory) => ({ label, collapsed: true, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	site,
	base,
	outDir,
	markdown: { rehypePlugins: [[rehypeBaseLinks, { base }]] },
	redirects: Object.fromEntries(
		Object.entries(moved).map(([from, to]) => [`/${from}`, `${base.replace(/\/$/, '')}/${to}/`]),
	),
	integrations: [
		starlight({
			title: 'Winter',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/c5xlabs/winter' }],
			plugins: [
				starlightLlmsTxt({
					projectName: 'Winter',
					description:
						'Winter is a platform of agentic development tools: the `winter` launcher, Winter Workspace, and Winter Fleet.',
					details: `These pages describe Winter Workspace ${workspace.version} and Winter Fleet ${fleet.version}. `
						+ 'Pages under `legacy/` describe the retired Python CLI; do not use its commands in a current workspace.',
					customSets: [
						{ label: 'Winter', paths: ['start/**', 'winter/**'], description: 'the platform and its launcher' },
						{ label: 'Winter Workspace', paths: ['workspace/**'], description: 'agentic development workspaces' },
						{ label: 'Winter Fleet', paths: ['fleet/**'], description: 'orchestration for fleets of coding agents' },
					],
					demote: ['legacy/**'],
					exclude: ['legacy/**'],
				}),
			],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'What is Winter?', slug: 'start' },
						{ label: 'Glossary', slug: 'start/glossary' },
					],
				},
				{
					label: 'Winter',
					items: [
						{ label: 'Overview', slug: 'winter' },
						{ label: 'Install', slug: 'winter/install' },
						{ label: 'Choose versions', slug: 'winter/versions' },
						{ label: 'Commands', slug: 'winter/commands' },
						{ label: 'Configuration', slug: 'winter/configuration' },
					],
				},
				{
					label: 'Winter Workspace',
					badge: { text: workspace.version, variant: 'note' },
					items: [
						{ label: 'Overview', slug: 'workspace' },
						{ label: 'Quick start', slug: 'workspace/quick-start' },
						{ label: 'How a workspace is laid out', slug: 'workspace/layout' },
						{ label: 'Feature environments', slug: 'workspace/environments' },
						{ label: 'Git across repositories', slug: 'workspace/git' },
						{ label: 'Provisioning', slug: 'workspace/provisioning' },
						{ label: 'Services', slug: 'workspace/services' },
						{ label: 'Extensions and agents', slug: 'workspace/extensions' },
						{ label: 'config.toml', slug: 'workspace/configuration' },
						{ label: 'Moving from the Python CLI', slug: 'workspace/migrating' },
						all('Demos', 'workspace/demos'),
						all('Command reference', 'workspace/reference'),
					],
				},
				{
					label: 'Winter Fleet',
					badge: { text: fleet.version, variant: 'note' },
					items: [
						{ label: 'Overview', slug: 'fleet' },
						{ label: 'Quick start', slug: 'fleet/quick-start' },
						{ label: 'Concepts', slug: 'fleet/concepts' },
						{ label: 'Write a workflow graph', slug: 'fleet/graphs' },
						{ label: 'Land work on GitHub', slug: 'fleet/landing' },
						all('Using the clients', 'fleet/guide'),
						all('Operating a fleet', 'fleet/operate'),
						all('Reference', 'fleet/reference'),
					],
				},
				{
					label: 'Ecosystem',
					collapsed: true,
					items: [
						{ label: 'Overview', slug: 'ecosystem' },
						{ label: 'winter-github', slug: 'ecosystem/winter-github' },
						{ label: 'winter-workflow', slug: 'ecosystem/winter-workflow' },
						{ label: 'winter-context', slug: 'ecosystem/winter-context' },
						{ label: 'winter-nvim', slug: 'ecosystem/winter-nvim' },
						all('Conventions', 'conventions'),
					],
				},
				all('Legacy Python CLI', 'legacy'),
			],
		}),
	],
});
