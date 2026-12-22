// Pages link to each other from the site root (`/workspace/quick-start/`). This adds the base path the
// site is built for, so that no page has to know the address it is served at.
export function rehypeBaseLinks({ base }) {
	const prefix = base.replace(/\/$/, '');
	const visit = (node) => {
		for (const name of ['href', 'src']) {
			const value = node.properties?.[name];
			if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')) {
				node.properties[name] = prefix + value;
			}
		}
		node.children?.forEach(visit);
	};
	return visit;
}
