<script lang="ts">
	import { site } from '$lib/site';
	import { reveal } from '$lib/actions/reveal';

	const features = [
		{
			title: 'Passkey signing',
			body: 'Sign with Face ID or Touch ID. WebAuthn / P-256 — no seed phrase, no hardware key.'
		},
		{
			title: 'One address, every chain',
			body: 'The same account across 12 EVM networks, from Ethereum and Base to Arbitrum and Polygon.'
		},
		{
			title: 'Audited foundations',
			body: 'Built on unmodified Safe v1.4.1 smart accounts and an independently audited WebAuthn signer.'
		},
		{
			title: 'Self-hostable',
			body: 'Bundler, backend, and web app can all run on your own infrastructure. No vendor lock-in.'
		}
	];

	const stats = [
		{ value: '12', label: 'EVM chains' },
		{ value: '0', label: 'Seed phrases' },
		{ value: '100%', label: 'Open source' },
		{ value: '1', label: 'Address everywhere' }
	];
</script>

<section class="section flagship" id="vela">
	<div class="container">
		<div class="panel reveal" use:reveal>
			<div class="intro">
				<p class="eyebrow">// our flagship</p>
				<div class="title-row">
					<h2>Vela Wallet</h2>
					<span class="badge">Live</span>
				</div>
				<p class="claim">Your keys. Your face.</p>
				<p class="muted desc">
					A self-custodial wallet for ETH and ERC-20 tokens. You hold and move assets with a passkey
					stored on your device — the private key never leaves it, and Monday Labs never touches it.
					We can’t access your keys. Not “we promise not to” — we architecturally can’t.
				</p>
				<div class="actions">
					<a class="btn btn-primary" href={site.links.vela} target="_blank" rel="noreferrer">
						Visit getvela.app
						<span aria-hidden="true">↗</span>
					</a>
					<a class="btn btn-ghost" href={site.links.velaApp} target="_blank" rel="noreferrer">
						Open the web wallet
					</a>
				</div>
			</div>

			<div class="features">
				{#each features as f, i (f.title)}
					<div class="feature reveal" use:reveal={{ delay: i * 70 }}>
						<svg class="tick" viewBox="0 0 20 20" aria-hidden="true">
							<path
								d="M4 10.5L8.5 15L16 5.5"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						<div>
							<h3>{f.title}</h3>
							<p class="muted">{f.body}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="stats reveal" use:reveal>
			{#each stats as s (s.label)}
				<div class="stat">
					<span class="value">{s.value}</span>
					<span class="label muted">{s.label}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.panel {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(32px, 5vw, 64px);
		padding: clamp(32px, 4vw, 52px);
		border: 1px solid var(--border);
		border-radius: 20px;
		background:
			radial-gradient(600px 300px at 100% 0%, var(--accent-dim), transparent 60%),
			linear-gradient(180deg, var(--surface), var(--bg-elev));
	}

	.title-row {
		display: flex;
		align-items: center;
		gap: 14px;
		margin-block: 0.5em 0.35em;
	}

	h2 {
		font-size: clamp(2rem, 4vw, 2.8rem);
	}

	.badge {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--accent);
		padding: 4px 10px;
		border: 1px solid var(--accent);
		border-radius: 999px;
		line-height: 1;
	}

	.claim {
		font-size: 1.3rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		margin-bottom: 0.7em;
	}

	.desc {
		font-size: 1.02rem;
		max-width: 46ch;
		margin-bottom: 1.8em;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}

	.features {
		display: flex;
		flex-direction: column;
		gap: 22px;
		align-self: center;
	}

	.feature {
		display: flex;
		gap: 14px;
	}

	.tick {
		flex: none;
		width: 24px;
		height: 24px;
		margin-top: 2px;
		color: var(--accent);
		background: var(--accent-dim);
		border-radius: 7px;
		padding: 2px;
	}

	.feature h3 {
		font-size: 1.02rem;
		margin-bottom: 0.25em;
	}

	.feature p {
		font-size: 0.94rem;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 18px;
		margin-top: 18px;
	}

	.stat {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 24px 22px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg-elev);
	}

	.value {
		font-family: var(--font-mono);
		font-size: clamp(1.7rem, 3vw, 2.2rem);
		font-weight: 500;
		color: var(--text);
		letter-spacing: -0.02em;
	}

	.label {
		font-size: 0.86rem;
	}

	@media (max-width: 860px) {
		.panel {
			grid-template-columns: 1fr;
		}
		.stats {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
