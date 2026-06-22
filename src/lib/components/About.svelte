<script lang="ts">
	import { site } from '$lib/site';
	import { reveal } from '$lib/actions/reveal';
</script>

<section class="section about" id="about">
	<div class="container">
		<div class="grid reveal" use:reveal>
			<div class="lead">
				<p class="eyebrow">// about</p>
				<h2>A small team building the tools we wanted to use.</h2>
			</div>
			<div class="body">
				<p>
					Monday Labs is an independent engineering studio working on self-custodial crypto. We got
					tired of choosing between wallets that were easy but custodial and wallets that were
					secure but punishing — so we set out to build software that is both, and that holds up to
					scrutiny.
				</p>
				<p class="muted">
					We build in the open. Our infrastructure is designed so that nothing critical depends on
					us staying online or staying in business: the code is public, the accounts live on-chain,
					and everything we run can be self-hosted. If Monday Labs disappeared tomorrow, your wallet
					would keep working.
				</p>
			</div>
		</div>

		<div class="cta-band reveal" use:reveal>
			<div>
				<h3>Build on solid ground.</h3>
				<p class="muted">
					Partnerships, security questions, or just want to talk shop? We read every message.
				</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-primary" href="mailto:{site.email}">{site.email}</a>
				<a class="btn btn-ghost" href={site.links.github} target="_blank" rel="noreferrer">
					View our code <span aria-hidden="true">↗</span>
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(32px, 6vw, 72px);
		align-items: start;
		margin-bottom: clamp(56px, 8vw, 96px);
	}

	h2 {
		font-size: clamp(1.8rem, 3.4vw, 2.6rem);
		margin-top: 0.4em;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 1.2em;
		font-size: 1.06rem;
		padding-top: 0.4em;
	}

	.cta-band {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 28px;
		padding: clamp(28px, 4vw, 44px);
		border: 1px solid var(--border);
		border-radius: 20px;
		background:
			radial-gradient(500px 240px at 0% 0%, var(--accent-dim), transparent 60%), var(--bg-elev);
	}

	.cta-band h3 {
		font-size: clamp(1.4rem, 2.6vw, 1.9rem);
		margin-bottom: 0.4em;
	}

	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}

	@media (max-width: 760px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
