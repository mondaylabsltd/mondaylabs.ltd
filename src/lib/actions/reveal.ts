import type { Action } from 'svelte/action';

interface RevealOptions {
	/** Delay in ms before the element animates in. */
	delay?: number;
}

/**
 * Reveal-on-scroll. Marks the node hidden, then reveals it once it enters the
 * viewport. Respects `prefers-reduced-motion` and degrades gracefully without
 * IntersectionObserver (content stays visible).
 */
export const reveal: Action<HTMLElement, RevealOptions | undefined> = (node, options) => {
	const reduce =
		typeof window !== 'undefined' &&
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

	if (typeof IntersectionObserver === 'undefined' || reduce) {
		node.dataset.revealed = 'true';
		return;
	}

	node.dataset.revealed = 'false';
	if (options?.delay) node.style.transitionDelay = `${options.delay}ms`;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.dataset.revealed = 'true';
					observer.unobserve(node);
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
};
