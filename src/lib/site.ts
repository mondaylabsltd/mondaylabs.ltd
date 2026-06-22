/**
 * Central site config. Edit links/contact here — components read from this.
 */
export const site = {
	name: 'Monday Labs',
	legalName: 'Monday Labs Ltd',
	domain: 'mondaylabs.ltd',
	url: 'https://mondaylabs.ltd',
	tagline: "Crypto software you don't have to trust.",
	description:
		'Monday Labs is an engineering studio building open-source, self-custodial wallets and infrastructure. Verifiable by design — every line on GitHub, every key on your own device.',
	email: 'hello@mondaylabs.ltd',
	links: {
		vela: 'https://getvela.app',
		velaApp: 'https://wallet.getvela.app/onboarding',
		// Monday Labs GitHub organization — all repos live here.
		github: 'https://github.com/mondaylabsltd',
		velaRepo: 'https://github.com/mondaylabsltd/vela-wallet',
		x: 'https://x.com/realvelawallet',
		telegram: 'https://t.me/velawallet'
	}
} as const;

export type Site = typeof site;
