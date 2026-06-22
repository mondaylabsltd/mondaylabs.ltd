<script lang="ts">
	import Logo from './Logo.svelte';
	import { site } from '$lib/site';

	let scrolled = $state(false);

	function onScroll() {
		scrolled = window.scrollY > 12;
	}
</script>

<svelte:window onscroll={onScroll} />

<header class="nav" class:scrolled>
	<div class="container nav-inner">
		<a href="#top" class="brand" aria-label="Monday Labs — home">
			<Logo size={26} withWordmark />
		</a>

		<nav class="links" aria-label="Primary">
			<a href="#principles">Principles</a>
			<a href="#vela">Vela</a>
			<a href="#trust">Trust</a>
			<a href="#about">About</a>
		</nav>

		<a class="btn btn-ghost cta" href={site.links.vela} target="_blank" rel="noreferrer">
			Explore Vela
			<span aria-hidden="true">↗</span>
		</a>
	</div>
</header>

<style>
	.nav {
		position: sticky;
		top: 0;
		z-index: 50;
		border-bottom: 1px solid transparent;
		transition:
			background-color 0.3s var(--ease),
			border-color 0.3s var(--ease),
			backdrop-filter 0.3s var(--ease);
	}

	.nav.scrolled {
		background: color-mix(in srgb, var(--bg) 72%, transparent);
		backdrop-filter: blur(12px);
		border-bottom-color: var(--border);
	}

	.nav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		height: 64px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
	}

	.links {
		display: flex;
		align-items: center;
		gap: 30px;
		font-size: 0.92rem;
	}

	.links a {
		color: var(--text-muted);
		transition: color 0.18s var(--ease);
	}

	.links a:hover {
		color: var(--text);
	}

	.cta {
		padding: 0.55em 1em;
		font-size: 0.9rem;
	}

	@media (max-width: 760px) {
		.links {
			display: none;
		}
	}

	@media (max-width: 460px) {
		.cta {
			display: none;
		}
	}
</style>
