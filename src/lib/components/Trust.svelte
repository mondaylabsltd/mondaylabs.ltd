<script lang="ts">
	import { site } from '$lib/site';
	import { reveal } from '$lib/actions/reveal';

	const items = [
		{
			label: 'Open source',
			body: 'The app and the services behind it are public. Read it, fork it, run it yourself.',
			href: site.links.velaRepo,
			cta: 'vela-wallet'
		},
		{
			label: 'Audited foundations',
			body: 'Unmodified Safe v1.4.1 smart accounts and an independently audited WebAuthn signer.',
			href: 'https://github.com/safe-fndn/safe-smart-account/tree/release/v1.4.1',
			cta: 'Safe v1.4.1'
		},
		{
			label: 'On-chain accounts',
			body: 'Smart accounts on ERC-4337 — every wallet and transaction is verifiable on-chain.',
			href: 'https://eips.ethereum.org/EIPS/eip-4337',
			cta: 'ERC-4337'
		},
		{
			label: 'Standards, not secrets',
			body: 'Authentication built on the W3C WebAuthn standard, signed with P-256 passkeys.',
			href: 'https://www.w3.org/TR/webauthn-2/',
			cta: 'WebAuthn'
		}
	];
</script>

<section class="section trust" id="trust">
	<div class="container">
		<div class="layout">
			<header class="head reveal" use:reveal>
				<p class="eyebrow">// don't trust — verify</p>
				<h2>Proof you can check yourself.</h2>
				<p class="muted">
					We don’t ask you to take our word for it. Every claim below links to something you can
					open, read, and confirm — the code, the contracts, the standards.
				</p>
			</header>

			<ul class="list">
				{#each items as item, i (item.label)}
					<li class="reveal" use:reveal={{ delay: i * 70 }}>
						<a href={item.href} target="_blank" rel="noreferrer">
							<div class="row">
								<span class="label">{item.label}</span>
								<span class="link">{item.cta} <span aria-hidden="true">↗</span></span>
							</div>
							<p class="muted">{item.body}</p>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.layout {
		display: grid;
		grid-template-columns: 0.85fr 1.15fr;
		gap: clamp(36px, 6vw, 80px);
		align-items: start;
	}

	.head {
		position: sticky;
		top: 96px;
	}

	h2 {
		font-size: clamp(1.9rem, 3.6vw, 2.7rem);
		margin-block: 0.4em 0.5em;
	}

	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--border);
	}

	.list li a {
		display: block;
		padding: 26px 4px;
		border-bottom: 1px solid var(--border);
		transition: padding-left 0.22s var(--ease);
	}

	.list li a:hover {
		padding-left: 12px;
	}

	.row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 0.4em;
	}

	.label {
		font-size: 1.18rem;
		font-weight: 600;
		color: var(--text);
	}

	.link {
		font-family: var(--font-mono);
		font-size: 0.82rem;
		color: var(--accent);
		white-space: nowrap;
	}

	.list p {
		font-size: 0.97rem;
		max-width: 58ch;
	}

	@media (max-width: 820px) {
		.layout {
			grid-template-columns: 1fr;
		}
		.head {
			position: static;
		}
	}
</style>
