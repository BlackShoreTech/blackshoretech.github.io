<script lang="ts">
	import ContextGraph from '#lib/ContextGraph/ContextGraph.svelte';

	const project = ['Customer', 'Project'];
	const terms = ['Customer', 'Contract', 'Amendment'];
	const roles = [
		{
			name: 'Account manager',
			visible: [...project, ...terms.slice(1)],
			answer:
				'90 days’ notice. Amendment 2 replaced the original 180-day clause. I can’t calculate the margin with your access.',
			sources: 'Service agreement §9.2 · Amendment 2 §3'
		},
		{
			name: 'Finance',
			visible: [...terms, 'Invoices', 'Costs'],
			answer:
				'90 days’ notice. Last quarter’s gross margin was 24% on €50,000 in revenue and €38,000 in direct costs.',
			sources: 'Amendment 2 §3 · Quarterly invoices · Cost ledger'
		},
		{
			name: 'Contractor',
			visible: project,
			answer:
				'I can read the project brief. It contains neither the renewal terms nor the figures needed to calculate margin.',
			sources: 'Northquay Freight · Project brief'
		}
	];
	let selected = $state(0);
	const role = $derived(roles[selected]);
</script>

<div class="border border-zinc-800 bg-black font-sans">
	<div class="flex flex-wrap items-center gap-2 border-b border-zinc-800 p-4 sm:px-7">
		<span class="mr-auto w-full text-sm text-zinc-400 sm:w-auto">Try the same question as</span>
		{#each roles as option, i (option.name)}
			<button
				type="button"
				class="cursor-pointer rounded-full border border-zinc-700 px-3 py-2 text-sm text-zinc-300 hover:border-zinc-400 aria-pressed:bg-zinc-100 aria-pressed:text-black"
				aria-pressed={i === selected}
				onclick={() => (selected = i)}
			>
				{option.name}
			</button>
		{/each}
	</div>
	<div class="grid items-center lg:grid-cols-[1.4fr_1fr]">
		<ContextGraph visible={role.visible} />
		<div class="p-6 sm:p-9">
			<p class="text-sm text-zinc-400">Example session · {role.name}</p>
			<p class="my-5 font-serif text-2xl">
				What notice do we owe Northquay Freight, and what was our margin last quarter?
			</p>
			<div aria-live="polite" aria-atomic="true">
				<p class="border-l border-slate-500 pl-4 text-base leading-relaxed text-slate-200">
					{role.answer}
				</p>
				<p class="mt-5 text-sm text-zinc-400">{role.sources}</p>
				<p class="sr-only">Accessible records: {role.visible.join(', ')}</p>
			</div>
		</div>
	</div>
</div>
