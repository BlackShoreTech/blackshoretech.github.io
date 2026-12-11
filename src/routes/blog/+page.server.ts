import { slugFromPath } from '#lib/utils.ts';

export async function load(): Promise<{ posts: App.BlogPost[] }> {
	const modules = import.meta.glob(`/src/posts/*.{md,svx,svelte.md}`);

	const posts = await Promise.all(
		Object.entries(modules).map(([path, resolver]) =>
			resolver().then(
				(post) =>
					({
						slug: slugFromPath(path),
						...(post as App.MdsvexFile).metadata
					}) as unknown as App.BlogPost
			)
		)
	);

	const publishedPosts = posts.filter((post) => post.published).slice(0, 10);
	publishedPosts.sort((a, b) => (new Date(a.date) > new Date(b.date) ? -1 : 1));

	return { posts: publishedPosts };
}
