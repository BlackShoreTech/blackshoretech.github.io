<script lang="ts">
	import ChromeTitle from '#lib/ChromeTitle/ChromeTitle.svelte';
	import { reveal } from '#lib/reveal.ts';
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});

	const email = 'contact@blackshoretech.com';
	const mailto = `mailto:${email}`;

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: 'Blackshore Technology Limited',
		description:
			'AI engineering for businesses: company context, agent harnesses and AI integration, from pilot to daily use.',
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

	const problems = [
		{
			title: 'It doesn\u2019t know your business',
			description:
				'It has read the internet. It has not read your contracts, your product codes, or the reason a decision was made last year.'
		},
		{
			title: 'Nobody can vouch for it',
			description:
				'No one can say what it is allowed to touch, what it did yesterday, or whether last week\u2019s change made it better or worse.'
		},
		{
			title: 'It never leaves the demo',
			description:
				'It works in a meeting. Then it meets live data, permissions and edge cases, and never reaches the people it was meant for.'
		}
	];

	const goodFit = [
		'You have a specific process AI should be handling',
		'A pilot showed promise and then stalled',
		'You want agents your team can trust with live systems',
		'Your company knowledge is scattered across tools and people\u2019s heads'
	];

	const poorFit = [
		'You want a strategy deck rather than working software',
		'You need a large team on site for a year',
		'You\u2019re looking for the cheapest way to add a chatbot'
	];

	const layers = [
		{ name: 'Your people and procedures', note: 'Where the work happens', ours: false },
		{ name: 'Integration', note: 'AI inside the tools you already use', ours: true },
		{ name: 'Harness', note: 'Permissions, approvals, logs, tests', ours: true },
		{ name: 'Company context', note: 'Your data, terminology and rules', ours: true },
		{ name: 'Models', note: 'Bought in, and replaced every few months', ours: false }
	];

	const services = [
		{
			label: 'Company context',
			title: 'We teach AI how your business works',
			description:
				'A model knows nothing about your company until someone puts it in a form it can use. For one part of your business, say customer contracts, we map the things, terms and rules involved and where each one lives, then write a set of test questions with known answers. You get a context any model can use, and a way to check it is right.',
			items: [
				'A map of your customers, products and rules, and how they connect (a context graph)',
				'An agreed vocabulary: what your terms mean and how they relate (an ontology)',
				'Retrieval across your documents and data',
				'Test questions that show when an answer is wrong'
			]
		},
		{
			label: 'Agent harnesses',
			title: 'Agents that act within limits you set',
			description:
				'An agent is a model plus everything built around it. Engineers call that surrounding system the harness: the tools it can use, what it may touch, what needs a person\u2019s sign-off, and a record of every action. It is the difference between an assistant that suggests and one you can let do the work.',
			items: [
				'Tools and permissions scoped to the job',
				'Human approval where it matters',
				'Evals: tests built from your own cases',
				'Logs you can audit'
			]
		},
		{
			label: 'AI integration',
			title: 'AI inside the systems you already run',
			description:
				'Not another chat window. We put AI into the workflows, internal tools and back-office procedures your team already uses, starting with one process and a measure of success agreed in advance. Typical starting points: document intake, quote preparation, compliance checks, support triage.',
			items: [
				'Workflow and back-office automation',
				'Internal tools and assistants',
				'Connections to your existing systems',
				'Recovery for pilots that stalled'
			]
		}
	];

	const steps = [
		{
			number: '01',
			title: 'Map',
			description:
				'We start with one workflow, not a transformation programme. A short, fixed-scope review of the process, the systems and the data ends in a written recommendation: go or no-go, what success looks like, and how it will be measured.'
		},
		{
			number: '02',
			title: 'Build',
			description:
				'We build inside your environment, against your own cases and alongside your team. You see working software early, with the test results that show whether it is good enough to ship.'
		},
		{
			number: '03',
			title: 'Hand over',
			description:
				'You own the code, the documentation and the tests, and it is built so the model underneath can be swapped as better ones arrive. Your team is trained to run it. We stay on if you want us to, not because you have to.'
		}
	];

	const principles = [
		{
			title: 'Senior engineers, start to finish',
			description:
				'The people you speak to are the people who do the work. There is no junior team to hand it to.'
		},
		{
			title: 'Few engagements at a time',
			description:
				'We take on a small number of projects so that each one gets our full attention until it is in use.'
		},
		{
			title: 'Safety as engineering',
			description:
				'We have worked in AI safety and alignment research. Least-privilege access, approval gates and audit trails are designed in from the first day.'
		}
	];

	const faqs = [
		{
			question: 'Why not build this in-house?',
			answer:
				'Often you should. We are useful when your team hasn\u2019t put agents into production before, or can\u2019t spare the people. We build alongside your engineers, and then we leave.'
		},
		{
			question: 'You\u2019re a small firm. What happens when the project ends?',
			answer:
				'You keep everything: code, documentation, tests and the knowledge of how it works. Handover is planned from the first week, and your team is trained to run the system without us.'
		},
		{
			question: 'Is our data safe?',
			answer:
				'We work inside your environment and your accounts. Agents get the minimum access the job needs, sensitive actions wait for a person, and everything is logged. You will know exactly which model providers see which data, and we build to GDPR and the EU AI Act.'
		},
		{
			question: 'Our data is a mess. Do we need to fix that first?',
			answer:
				'No. We start with the context for one part of the business, not a data-platform rebuild, and extend it as each new use earns its place.'
		},
		{
			question: 'How does an engagement start?',
			answer:
				'With a call, then a short, fixed-scope review of one workflow that ends in a written recommendation. If it isn\u2019t a good candidate for AI, we\u2019ll say so.'
		}
	];

	const fade = (visible: boolean): string =>
		visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0';
</script>

<svelte:head>
	<title>AI Engineering for Business, Dublin | Blackshore Technology</title>
	<meta
		name="description"
		content="A small senior team in Dublin taking AI from pilot to daily use: company context, agent harnesses and systems integration. You own the code."
	/>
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
	<meta
		property="og:description"
		content="A small senior team in Dublin taking AI from pilot to daily use: company context, agent harnesses and systems integration. You own the code."
	/>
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
	<meta
		name="twitter:description"
		content="A small senior team in Dublin taking AI from pilot to daily use: company context, agent harnesses and systems integration. You own the code."
	/>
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

	{@render divider()}

	<section class="relative z-10 px-8 py-24 md:py-32">
		<div class="mx-auto max-w-6xl">
			<div class="mx-auto max-w-3xl text-center" use:reveal>
				<p class="eyebrow mb-6">The problem</p>
				<h2 class="mb-6 font-serif text-3xl text-zinc-200 md:text-5xl">
					The model is the easy part
				</h2>
				<p class="font-serif text-lg leading-relaxed text-zinc-500 md:text-xl">
					Any company can buy a capable model. Whether it does useful work in yours depends on what
					is built around it.
				</p>
			</div>

			<div class="mt-16 grid gap-px bg-zinc-800/50 md:grid-cols-3">
				{#each problems as problem, i (problem.title)}
					<div class="bg-black p-8 md:p-10" use:reveal={i * 120}>
						<h3 class="mb-4 font-serif text-xl text-zinc-200">{problem.title}</h3>
						<p class="font-serif text-base leading-relaxed text-zinc-500">
							{problem.description}
						</p>
					</div>
				{/each}
			</div>

			<div class="mt-px grid gap-px bg-zinc-800/50 md:grid-cols-2" use:reveal>
				<div class="bg-black p-8 md:p-10">
					<p class="eyebrow mb-6">We&rsquo;re a good fit if</p>
					<ul class="space-y-4">
						{#each goodFit as item (item)}
							<li class="flex gap-3 font-serif text-base text-zinc-300">
								<span class="mt-[0.7em] h-px w-4 shrink-0 bg-zinc-400" aria-hidden="true"></span>
								{item}
							</li>
						{/each}
					</ul>
				</div>
				<div class="bg-black p-8 md:p-10">
					<p class="eyebrow mb-6">Probably not if</p>
					<ul class="space-y-4">
						{#each poorFit as item (item)}
							<li class="flex gap-3 font-serif text-base text-zinc-500">
								<span class="mt-[0.7em] h-px w-4 shrink-0 bg-zinc-700" aria-hidden="true"></span>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</section>

	{@render divider()}

	<section id="what-we-build" class="relative z-10 scroll-mt-24 px-8 py-24 md:py-32">
		<div class="mx-auto max-w-6xl">
			<div class="grid items-center gap-16 md:grid-cols-2">
				<div use:reveal>
					<p class="eyebrow mb-6">What we build</p>
					<h2 class="mb-6 font-serif text-3xl text-zinc-200 md:text-5xl">
						The layers between the model and your business
					</h2>
					<p class="font-serif text-lg leading-relaxed text-zinc-500">
						Models are bought in, and they keep changing. Your people and procedures are yours. We
						build the three layers in between, and they stay useful whichever model sits underneath.
					</p>
				</div>

				<ol class="space-y-2" use:reveal={150}>
					{#each layers as layer (layer.name)}
						<li
							class="flex items-baseline justify-between gap-6 border px-6 py-5 {layer.ours
								? 'border-zinc-600 bg-zinc-900/70'
								: 'border-dashed border-zinc-800 bg-black/40'}"
						>
							<span class="font-serif text-lg {layer.ours ? 'text-zinc-100' : 'text-zinc-500'}">
								{layer.name}
							</span>
							<span class="text-right font-serif text-sm text-zinc-500">{layer.note}</span>
						</li>
					{/each}
				</ol>
			</div>

			<div class="mt-20 space-y-8">
				{#each services as service, i (service.label)}
					<article
						class="grid gap-8 border border-zinc-800/60 bg-zinc-950/60 p-8 transition-colors duration-500 hover:border-zinc-700 md:grid-cols-12 md:p-12"
						use:reveal
					>
						<div class="md:col-span-7">
							<p class="eyebrow mb-5">
								<span class="mr-3 text-zinc-700">0{i + 1}</span>{service.label}
							</p>
							<h3 class="mb-5 font-serif text-2xl text-zinc-100 md:text-3xl">{service.title}</h3>
							<p class="font-serif text-base leading-relaxed text-zinc-400 md:text-lg">
								{service.description}
							</p>
						</div>
						<ul
							class="space-y-3 self-center border-t border-zinc-800/60 pt-8 md:col-span-4 md:col-start-9 md:border-t-0 md:border-l md:pt-0 md:pl-10"
						>
							{#each service.items as item (item)}
								<li class="flex gap-3 font-serif text-base text-zinc-400">
									<span class="mt-[0.7em] h-px w-4 shrink-0 bg-zinc-600" aria-hidden="true"></span>
									{item}
								</li>
							{/each}
						</ul>
					</article>
				{/each}
			</div>
		</div>
	</section>

	{@render divider()}

	<section class="relative z-10 px-8 py-24 md:py-32">
		<div class="mx-auto max-w-6xl">
			<div class="mx-auto max-w-3xl text-center" use:reveal>
				<p class="eyebrow mb-6">How we work</p>
				<h2 class="font-serif text-3xl text-zinc-200 md:text-5xl">One workflow at a time</h2>
			</div>

			<div class="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
				{#each steps as step, i (step.number)}
					<div class="border-t border-zinc-800 pt-8" use:reveal={i * 120}>
						<p class="silver-text mb-6 inline-block font-serif text-4xl">{step.number}</p>
						<h3 class="mb-4 font-serif text-2xl text-zinc-200">{step.title}</h3>
						<p class="font-serif text-base leading-relaxed text-zinc-500">{step.description}</p>
					</div>
				{/each}
			</div>

			<p class="mt-16 text-center" use:reveal>
				<a
					href={mailto}
					class="border-b border-zinc-700 pb-1 font-serif text-lg text-zinc-300 transition-colors hover:border-zinc-300 hover:text-white"
				>
					Have a workflow in mind? Tell us about it
				</a>
			</p>
		</div>
	</section>

	{@render divider()}

	<section class="relative z-10 px-8 py-24 md:py-32">
		<div class="mx-auto max-w-6xl">
			<div class="mx-auto max-w-3xl text-center" use:reveal>
				<p class="eyebrow mb-6">Why Blackshore</p>
				<h2 class="font-serif text-3xl text-zinc-200 md:text-5xl">Small on purpose</h2>
			</div>

			<div class="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
				{#each principles as principle, i (principle.title)}
					<div use:reveal={i * 120}>
						<h3 class="mb-3 font-serif text-xl text-zinc-200">{principle.title}</h3>
						<p class="font-serif text-base leading-relaxed text-zinc-500">
							{principle.description}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	{@render divider()}

	<section class="relative z-10 px-8 py-24 md:py-32">
		<div class="mx-auto max-w-3xl">
			<div class="text-center" use:reveal>
				<p class="eyebrow mb-6">Questions</p>
				<h2 class="font-serif text-3xl text-zinc-200 md:text-5xl">Common questions</h2>
			</div>

			<div class="mt-16 border-t border-zinc-800" use:reveal>
				{#each faqs as faq (faq.question)}
					<details class="group border-b border-zinc-800">
						<summary
							class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-lg text-zinc-300 transition-colors hover:text-white md:text-xl"
						>
							{faq.question}
							<span
								class="shrink-0 font-sans text-xl text-zinc-600 transition-transform duration-300 group-open:rotate-45"
								aria-hidden="true"
							>
								+
							</span>
						</summary>
						<p class="pr-10 pb-8 font-serif text-base leading-relaxed text-zinc-500 md:text-lg">
							{faq.answer}
						</p>
					</details>
				{/each}
			</div>
		</div>
	</section>

	{@render divider()}

	<section class="relative z-10 px-8 py-24 md:py-40">
		<div class="mx-auto max-w-3xl text-center" use:reveal>
			<h2 class="silver-text mb-6 inline-block font-serif text-4xl md:text-6xl">
				Start with one workflow
			</h2>

			<p class="mx-auto mb-10 max-w-xl font-serif text-lg leading-relaxed text-zinc-500 md:text-xl">
				Tell us about a process you think AI should be handling. We&rsquo;ll tell you whether it
				should, and what it would take. Two or three lines is enough.
			</p>

			<div class="flex flex-col items-center gap-6">
				<a
					href={mailto}
					class="group inline-flex items-center gap-2 border border-zinc-600 bg-zinc-800/50 px-10 py-4 font-serif text-lg text-zinc-100 transition-all hover:border-zinc-400 hover:bg-zinc-700/50 hover:text-white"
				>
					{email}
					<span
						class="inline-block transition-transform group-hover:translate-x-1"
						aria-hidden="true"
					>
						&rarr;
					</span>
				</a>

				<p class="font-serif text-sm text-zinc-600">Dublin, Ireland</p>
			</div>
		</div>
	</section>
</main>

{#snippet divider()}
	<div class="relative z-10 mx-auto w-full max-w-6xl px-8">
		<div class="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
	</div>
{/snippet}

<style>
	:global(body) {
		background-color: #000;
		color: #fff;
	}

	summary::-webkit-details-marker {
		display: none;
	}
</style>
