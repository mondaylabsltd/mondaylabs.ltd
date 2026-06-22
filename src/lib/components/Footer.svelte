<script lang="ts">
	import Logo from './Logo.svelte';
	import { site } from '$lib/site';

	const year = 2026;
</script>

<footer class="footer">
	<div class="container footer-inner">
		<div class="brand-col">
			<a href="#top" class="brand" aria-label="Monday Labs — home">
				<Logo size={26} withWordmark />
			</a>
			<p class="muted tag">Open-source, self-custodial crypto. Verifiable by design.</p>
		</div>

		<nav class="col" aria-label="Site">
			<span class="col-title">Site</span>
			<a href="#principles">Principles</a>
			<a href="#vela">Vela</a>
			<a href="#trust">Trust</a>
			<a href="#about">About</a>
		</nav>

		<nav class="col" aria-label="Product">
			<span class="col-title">Vela</span>
			<a href={site.links.vela} target="_blank" rel="noreferrer">getvela.app ↗</a>
			<a href={site.links.velaApp} target="_blank" rel="noreferrer">Web wallet ↗</a>
			<a href={site.links.velaRepo} target="_blank" rel="noreferrer">Source ↗</a>
		</nav>

		<nav class="col" aria-label="Connect">
			<span class="col-title">Connect</span>
			<a href={site.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
			<a href={site.links.x} target="_blank" rel="noreferrer">X / Twitter ↗</a>
			<a href={site.links.telegram} target="_blank" rel="noreferrer">Telegram ↗</a>
			<a href="mailto:{site.email}">Email</a>
		</nav>
	</div>

	<div class="container bar">
		<span class="muted">© {year} {site.legalName}. All rights reserved.</span>
		<span class="muted mono">don't trust — verify.</span>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--border);
		padding-top: 64px;
		margin-top: clamp(48px, 8vw, 96px);
		background: linear-gradient(180deg, transparent, var(--bg-elev));
	}

	.footer-inner {
		display: grid;
		grid-template-columns: 1.6fr repeat(3, 1fr);
		gap: 40px;
		padding-bottom: 48px;
	}

	.brand {
		display: inline-flex;
	}

	.tag {
		margin-top: 16px;
		font-size: 0.92rem;
		max-width: 32ch;
	}

	.col {
		display: flex;
		flex-direction: column;
		gap: 12px;
		font-size: 0.92rem;
	}

	.col-title {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		color: var(--text-faint);
		margin-bottom: 4px;
	}

	.col a {
		color: var(--text-muted);
		transition: color 0.18s var(--ease);
	}

	.col a:hover {
		color: var(--text);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 12px;
		padding-block: 22px;
		border-top: 1px solid var(--border);
		font-size: 0.86rem;
	}

	.mono {
		font-family: var(--font-mono);
		font-size: 0.8rem;
	}

	@media (max-width: 760px) {
		.footer-inner {
			grid-template-columns: 1fr 1fr;
			gap: 32px;
		}
		.brand-col {
			grid-column: 1 / -1;
		}
	}
</style>
