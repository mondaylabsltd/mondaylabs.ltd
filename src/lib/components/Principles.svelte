<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	const principles = [
		{
			no: '01',
			title: 'Self-custodial by default',
			body: 'Your keys never leave your device. We can’t move your funds, freeze them, or see them — not because we promise not to, but because the architecture gives us no way in.'
		},
		{
			no: '02',
			title: 'Open source, end to end',
			body: 'The app and every service behind it are public. You don’t have to trust a pitch — you can read the code, build it yourself, and run it on your own machine.'
		},
		{
			no: '03',
			title: 'Verifiable, not promised',
			body: 'Audited contracts, on-chain accounts, and standards anyone can check. We lead with proof — independent audits and public infrastructure — instead of marketing claims.'
		},
		{
			no: '04',
			title: 'Minimal on purpose',
			body: 'Every extra feature is more code to trust and more surface to attack. We ship less, keep the attack surface small, and harden what’s left.'
		}
	];
</script>

<section class="section" id="principles">
	<div class="container">
		<header class="head reveal" use:reveal>
			<p class="eyebrow">// how we build</p>
			<h2>Principles we don't bend.</h2>
			<p class="muted intro">
				Security software earns trust by being checkable, not by sounding confident. These four
				rules shape everything we ship.
			</p>
		</header>

		<div class="grid">
			{#each principles as p, i (p.no)}
				<article class="card reveal" use:reveal={{ delay: i * 80 }}>
					<span class="no">{p.no}</span>
					<h3>{p.title}</h3>
					<p class="muted">{p.body}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.head {
		max-width: 60ch;
		margin-bottom: 56px;
	}

	h2 {
		font-size: clamp(1.9rem, 3.6vw, 2.7rem);
		margin-block: 0.4em 0.5em;
	}

	.intro {
		font-size: 1.05rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 18px;
	}

	.card {
		position: relative;
		padding: 30px 28px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: linear-gradient(180deg, var(--surface), transparent 140%);
		transition:
			border-color 0.25s var(--ease),
			transform 0.25s var(--ease);
	}

	.card:hover {
		border-color: var(--border-strong);
		transform: translateY(-3px);
	}

	.no {
		font-family: var(--font-mono);
		font-size: 0.82rem;
		color: var(--accent);
	}

	.card h3 {
		font-size: 1.22rem;
		margin-block: 0.6em 0.5em;
	}

	.card p {
		font-size: 0.97rem;
	}

	@media (max-width: 720px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
