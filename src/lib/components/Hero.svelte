<script lang="ts">
	import { site } from '$lib/site';
	import { reveal } from '$lib/actions/reveal';
</script>

<section class="hero" id="top">
	<div class="container hero-grid">
		<div class="copy reveal" use:reveal>
			<p class="eyebrow">// engineering studio · self-custodial crypto</p>
			<h1>Crypto software you don't<br />have to trust.</h1>
			<p class="lede muted">
				Monday Labs builds open-source, self-custodial wallets and infrastructure — the kind you can
				verify yourself. Every line of code public, every key on your own device, nothing left to
				take on faith.
			</p>
			<div class="actions">
				<a class="btn btn-primary" href={site.links.vela} target="_blank" rel="noreferrer">
					Explore Vela
					<span aria-hidden="true">↗</span>
				</a>
				<a class="btn btn-ghost" href="#principles">How we build</a>
			</div>
		</div>

		<div class="terminal reveal" use:reveal={{ delay: 120 }} aria-hidden="true">
			<div class="term-bar">
				<span class="dot"></span><span class="dot"></span><span class="dot"></span>
				<span class="term-title">~ monday-labs</span>
			</div>
			<pre class="term-body"><span class="prompt">$</span> vela whoami
<span class="out"><span class="key">keys</span>     on-device · passkey · P-256</span>
<span class="out"><span class="key">custody</span>  self — we hold nothing</span>
<span class="out"><span class="key">source</span>   100% open · app + services</span>
<span class="out"><span class="key">audited</span>  Safe v1.4.1 · WebAuthn signer</span>
<span class="out"
					><span class="key">trust</span>    Apple / Google passkeys, <span class="ok">not us</span
					></span
				>
<span class="prompt blink">$ <span class="caret">▍</span></span></pre>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-block: clamp(96px, 14vw, 168px) clamp(64px, 9vw, 104px);
	}

	.hero-grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: clamp(36px, 6vw, 72px);
		align-items: center;
	}

	h1 {
		font-size: clamp(2.4rem, 6vw, 4rem);
		margin-bottom: 0.5em;
	}

	.lede {
		font-size: clamp(1.02rem, 1.5vw, 1.18rem);
		max-width: 33ch;
		margin-bottom: 2em;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}

	/* Terminal card */
	.terminal {
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: linear-gradient(180deg, var(--surface), var(--bg-elev));
		box-shadow:
			0 1px 0 0 rgba(255, 255, 255, 0.04) inset,
			0 30px 60px -30px rgba(0, 0, 0, 0.7);
		overflow: hidden;
	}

	.term-bar {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 12px 16px;
		border-bottom: 1px solid var(--border);
		background: rgba(255, 255, 255, 0.015);
	}

	.term-bar .dot {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: var(--border-strong);
	}

	.term-title {
		margin-left: 10px;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		color: var(--text-faint);
	}

	.term-body {
		margin: 0;
		padding: 22px 20px 24px;
		font-family: var(--font-mono);
		font-size: 0.86rem;
		line-height: 1.95;
		color: var(--text-muted);
		white-space: pre-wrap;
		word-break: break-word;
	}

	.prompt {
		color: var(--accent);
	}

	.out .key {
		display: inline-block;
		width: 8.5ch;
		color: var(--text-faint);
	}

	.out {
		color: var(--text);
	}

	.ok {
		color: var(--accent);
	}

	.caret {
		color: var(--accent);
	}

	.blink .caret {
		animation: blink 1.1s steps(1) infinite;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.blink .caret {
			animation: none;
		}
	}

	@media (max-width: 900px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}
		.lede {
			max-width: 52ch;
		}
		.terminal {
			order: 2;
		}
	}
</style>
