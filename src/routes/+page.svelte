<script lang="ts">
	import AppHub from '#lib/AppHub/AppHub.svelte';
	import ChromeTitle from '#lib/ChromeTitle/ChromeTitle.svelte';
	import HarnessDemo from '#lib/HarnessDemo.svelte';
	import SessionDemo from '#lib/ContextGraph/SessionDemo.svelte';
	import { reveal } from '#lib/reveal.ts';
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});

	const email = 'contact@blackshoretech.com';
	const mailto = `mailto:${email}`;

	const description =
		'Blackshore Technology is an AI engineering consultancy in Dublin. We connect AI agents to company records and build internal tools that staff can share.';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Blackshore Technology Limited',
		description,
		url: 'https://www.blackshoretech.com',
		logo: 'https://www.blackshoretech.com/logo.png',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Dublin',
			addressCountry: 'IE'
		},
		contactPoint: {
			'@type': 'ContactPoint',
			email,
			contactType: 'Customer Service'
		},
		sameAs: [
			'https://github.com/blackshoretech',
			'https://linkedin.com/company/blackshore-technology'
		]
	};

	const fade = (visible: boolean): string =>
		visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0';
</script>

<svelte:head>
	<title>AI Engineering for Business, Dublin | Blackshore Technology</title>
	<meta name="description" content={description} />
	<meta
		name="keywords"
		content="AI engineering, agent harness, context engineering, context graph, ontology, AI integration, AI agents, AI consultancy, Dublin, Ireland"
	/>
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href="https://www.blackshoretech.com/" />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://www.blackshoretech.com/" />
	<meta property="og:title" content="AI Engineering for Business, Dublin | Blackshore Technology" />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="https://www.blackshoretech.com/logo.png" />
	<meta property="og:locale" content="en_IE" />
	<meta property="og:site_name" content="Blackshore Technology" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content="https://www.blackshoretech.com/" />
	<meta
		name="twitter:title"
		content="AI Engineering for Business, Dublin | Blackshore Technology"
	/>
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="https://www.blackshoretech.com/logo.png" />

	<!-- JSON-LD Structured Data -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`}
</svelte:head>

<main class="relative flex min-h-screen flex-col text-white">
	<section class="relative z-10 flex min-h-[88vh] items-center justify-center px-8">
		<div class="max-w-5xl text-center">
			<h1
				class="mb-8 font-serif text-5xl tracking-tight transition-all duration-1000 md:text-7xl {fade(
					mounted
				)}"
			>
				<ChromeTitle text="Blackshore Technology" />
			</h1>

			<p
				class="mb-6 font-serif text-2xl text-zinc-200 transition-all delay-200 duration-1000 md:text-3xl {fade(
					mounted
				)}"
			>
				We build AI into how your business works.
			</p>

			<p
				class="mx-auto max-w-2xl font-serif text-lg leading-relaxed text-zinc-500 transition-all delay-300 duration-1000 md:text-xl {fade(
					mounted
				)}"
			>
				We&rsquo;re a small team of senior engineers in Dublin. We integrate AI into your systems
				and procedures, build the harnesses that let agents do the work, and set up the company
				context they need to do it properly.
			</p>

			<div
				class="mt-12 flex flex-col items-center gap-4 transition-all delay-500 duration-1000 {fade(
					mounted
				)}"
			>
				<a
					href={mailto}
					class="group inline-flex items-center gap-2 border border-zinc-700 bg-zinc-900/50 px-8 py-3 font-serif text-lg text-zinc-200 transition-all hover:border-zinc-500 hover:bg-zinc-800/50 hover:text-white"
				>
					Get in touch
					<span
						class="inline-block transition-transform group-hover:translate-x-1"
						aria-hidden="true"
					>
						&rarr;
					</span>
				</a>
			</div>
		</div>
	</section>

	<article class="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
		<section class="chapter mx-auto max-w-3xl" use:reveal>
			<h2>How much of your business can an agent see?</h2>
			<p>
				Open Claude Desktop and ask which customers are due to renew next quarter, what you agreed
				with them last time and how much you made on each account.
			</p>
			<p>
				If you had to answer that yourself, you’d probably start in the CRM. You’d open a few
				contracts, ask Finance for a spreadsheet and check with a colleague about the deal they did
				with one customer last November.
			</p>
			<p>
				We think a growing share of office work will start in a conversation with an agent. The
				interesting engineering question for us is how to give it the benefit of what that colleague
				knows, while keeping the finance spreadsheet private.
			</p>
		</section>

		<section class="chapter" id="what-we-build">
			<div class="pair" use:reveal>
				<div id="context">
					<h2><span>Company knowledge</span>Which contract counts?</h2>
					<p>
						The contract says 180 days’ notice. An amendment cuts it to 90. Both documents are
						signed, both turn up in a search, and only one gives you the right answer.
					</p>
					<p>
						We work out how your business identifies a customer across systems and what makes one
						agreement supersede another. Those definitions form your company’s ontology. The links
						between actual customers, agreements and clauses form a context graph.
					</p>
				</div>
				<div>
					<h2><span>Identity and permissions</span>Who’s asking?</h2>
					<p>
						The account manager needs the notice period. Finance wants to see the margin as well. A
						contractor working on the account might only need the project brief.
					</p>
					<p>
						We connect the agent to your sign-in system and check access as it retrieves each
						record. We also test what happens when someone changes teams or loses access to a shared
						folder.
					</p>
				</div>
			</div>
			<div class="mt-12" use:reveal><SessionDemo /></div>
		</section>

		<section class="chapter">
			<div class="pair" use:reveal>
				<h2><span>Internal software</span>Someone in Operations has already built it.</h2>
				<div>
					<p>
						Give the person who manages renewals an afternoon with a coding agent and they might
						build a tracker the whole sales team wants. Now they’re fielding questions about logins,
						hosting and why everyone can see the same accounts.
					</p>
					<p>
						We build a private app directory where staff can publish a tool, find one a colleague
						has made or contribute a change. We handle the shared parts, including hosting, sign-in,
						data access and a way to roll back a bad release. You decide who can publish to whom.
					</p>
				</div>
			</div>
			<div class="mt-12" use:reveal><AppHub /></div>
		</section>

		<section class="chapter pair">
			<div use:reveal>
				<h2><span>Agent infrastructure</span>What happens when you ask it to do something?</h2>
				<p>
					“Put a reminder in the CRM before we miss the notice deadline” sounds simple. Which date
					should it use? What if a colleague has already set one? Can the person asking write to
					that account?
				</p>
				<p>
					We build the software that handles those decisions around the model. Engineers call it a
					harness. It connects the agent to your tools, checks what it can do and records the
					outcome.
				</p>
				<p>
					We turn cases like a superseded clause or a duplicate reminder into tests your engineers
					can run whenever they change a model or a tool.
				</p>
			</div>
			<div use:reveal><HarnessDemo /></div>
		</section>

		<section class="chapter mx-auto max-w-3xl" use:reveal>
			<h2>What do you still have to look up by hand?</h2>
			<p>
				Send us a question your team regularly has to piece together across several systems. Tell us
				where you’d look and who you’d ask.
			</p>
			<p>
				On a first call we can work through the example with you, identify which records an agent
				would need and decide what would be worth testing with your team.
			</p>
			<a
				href={mailto}
				class="mt-9 inline-block border-b border-zinc-500 pb-1 font-serif text-lg text-zinc-200 hover:text-white sm:text-2xl"
			>
				{email} ↗
			</a>
		</section>
	</article>
</main>

<style>
	:global(body) {
		background-color: #000;
		color: #fff;
	}
	.chapter {
		border-top: 1px solid #27272a;
		padding-block: clamp(4rem, 8vw, 8rem);
		scroll-margin-top: 6rem;
	}
	.pair {
		display: grid;
		gap: 2.5rem;
		align-items: start;
	}
	@media (min-width: 960px) {
		.pair {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 5rem;
		}
	}
	.chapter h2 {
		font: 400 clamp(2rem, 3.5vw, 3.2rem)/1.1 var(--font-serif);
		letter-spacing: -0.035em;
		color: #e4e4e7;
		text-wrap: balance;
	}
	h2 span {
		display: block;
		font: 500 0.72rem/1.5 var(--font-sans);
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: #a1a1aa;
		margin-bottom: 1.5rem;
	}
	.chapter p {
		font: 400 clamp(1.125rem, 1.5vw, 1.3rem)/1.55 var(--font-serif);
		color: #b4b4bc;
	}
	.chapter p + p,
	.chapter h2 + p {
		margin-top: 1.25rem;
	}
</style>
