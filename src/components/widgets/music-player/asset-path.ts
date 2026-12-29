/** Resolve site-owned music assets under Astro’s configured deployment base. */
export function getAssetPath(path: string): string {
	if (!path || /^(?:https?:)?\/\//i.test(path)) return path;
	const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
	const normalized = `/${path.replace(/^\/+/, "")}`;
	return base && normalized.startsWith(`${base}/`)
		? normalized
		: `${base}${normalized}`;
}
