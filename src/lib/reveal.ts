export function reveal(node: HTMLElement, delay = 0): { destroy: () => void } {
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const inView = node.getBoundingClientRect().top < window.innerHeight;

	if (reduced || inView) return { destroy: () => {} };

	node.classList.add('reveal');
	node.style.transitionDelay = `${delay}ms`;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			node.classList.add('is-visible');
			observer.disconnect();
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);
	observer.observe(node);

	return { destroy: () => observer.disconnect() };
}
