<script lang="ts">
	interface Props {
		size?: number;
		withWordmark?: boolean;
	}

	let { size = 28, withWordmark = false }: Props = $props();
</script>

<span class="logo" style="--logo-size:{size}px">
	<svg
		width={size}
		height={size}
		viewBox="0 0 32 32"
		fill="none"
		role="img"
		aria-label="Monday Labs logo"
	>
		<path
			d="M7 23.5V9L16 18L25 9V23.5"
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<circle cx="16" cy="18" r="1.9" class="dot" />
	</svg>
	{#if withWordmark}
		<span class="wordmark">Monday<span class="wordmark-accent">Labs</span></span>
	{/if}
</span>

<style>
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 0.55em;
		color: var(--text);
	}

	.dot {
		fill: var(--accent);
	}

	.wordmark {
		font-weight: 600;
		font-size: 1.02rem;
		letter-spacing: -0.01em;
		white-space: nowrap;
	}

	.wordmark-accent {
		margin-left: 0.28em;
		color: var(--text-muted);
		font-weight: 500;
	}
</style>
