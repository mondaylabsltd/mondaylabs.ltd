<script lang="ts">
	import { site } from '$lib/site';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Principles from '$lib/components/Principles.svelte';
	import Flagship from '$lib/components/Flagship.svelte';
	import Trust from '$lib/components/Trust.svelte';
	import About from '$lib/components/About.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const title = `${site.name} — ${site.tagline}`;
	const ogImage = `${site.url}/og.svg`;

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: site.legalName,
		alternateName: site.name,
		url: site.url,
		description: site.description,
		email: site.email,
		sameAs: [site.links.github, site.links.x, site.links.telegram],
		makesOffer: {
			'@type': 'Offer',
			itemOffered: {
				'@type': 'SoftwareApplication',
				name: 'Vela Wallet',
				applicationCategory: 'FinanceApplication',
				url: site.links.vela
			}
		}
	};
	const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</${''}script>`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={site.description} />
	<link rel="canonical" href={site.url} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={site.description} />
	<meta property="og:url" content={site.url} />
	<meta property="og:image" content={ogImage} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={site.description} />
	<meta name="twitter:image" content={ogImage} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdScript}
</svelte:head>

<a class="skip-link" href="#vela">Skip to content</a>

<Nav />

<main>
	<Hero />
	<Principles />
	<Flagship />
	<Trust />
	<About />
</main>

<Footer />

<style>
	.skip-link {
		position: absolute;
		left: -999px;
		top: 8px;
		z-index: 100;
		padding: 10px 16px;
		background: var(--accent);
		color: #06231f;
		border-radius: 8px;
		font-weight: 600;
	}

	.skip-link:focus {
		left: 16px;
	}
</style>
