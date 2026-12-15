<script lang="ts">
	const apps = [
		{
			name: 'Renewal tracker',
			team: 'Operations',
			audience: 'Sales',
			contributors: 3,
			icon: 'M4 6h16v15H4z M8 3v6m8-6v6M4 12h16M8 16h3'
		},
		{
			name: 'Margin calculator',
			team: 'Finance',
			audience: 'Finance',
			contributors: 2,
			icon: 'M4 20V4m0 16h17M8 16v-3m5 3V9m5 7V5'
		},
		{
			name: 'Account handover',
			team: 'Sales',
			audience: 'All staff',
			contributors: 5,
			icon: 'M9 5H4v16h16V5h-5M9 3h6v4H9zM8 14l3 3 5-6'
		}
	];
	const customers = [
		{ name: 'Northquay Freight', days: 12 },
		{ name: 'Ellis & Co.', days: 24 },
		{ name: 'Tern Packaging', days: 47 }
	];
	const tasks = [
		'Introduce the new account owner',
		'Share the signed agreement',
		'Confirm the next review date'
	];
	let selected = $state(0);
	let windowDays = $state(30);
	let revenue = $state<number | undefined>(50000);
	let costs = $state<number | undefined>(38000);
	let completed = $state<string[]>([]);
	const app = $derived(apps[selected]);
</script>

<div class="border border-zinc-800 bg-zinc-950 font-sans">
	<div class="flex flex-wrap justify-between gap-2 border-b border-zinc-800 px-6 py-4 text-sm">
		<span class="font-medium">Company apps</span><span class="text-zinc-400">
			Interactive preview · Sample data
		</span>
	</div>
	<div class="grid md:grid-cols-[2fr_3fr]">
		<div class="grid content-start gap-2 p-3">
			{#each apps as item, i (item.name)}
				<button
					type="button"
					aria-pressed={selected === i}
					onclick={() => (selected = i)}
					class="flex cursor-pointer items-center gap-4 rounded-lg border border-transparent p-3 text-left hover:bg-zinc-900 aria-pressed:border-zinc-700 aria-pressed:bg-zinc-900 sm:p-5"
				>
					<svg
						class="size-10 shrink-0 rounded-xl border border-slate-600/60 bg-linear-to-br from-slate-600 to-zinc-900 p-2 text-slate-100"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d={item.icon} />
					</svg>
					<span>
						{item.name}<span class="mt-1 block text-sm text-zinc-400">
							{item.team} · {item.contributors} contributors
						</span>
					</span>
				</button>
			{/each}
		</div>
		<div class="min-w-0 border-zinc-800 bg-black p-6 max-md:border-t md:border-l md:p-9">
			<p class="text-sm text-zinc-400">Shared with {app.audience}</p>
			<h3 class="mt-1 mb-6 font-serif text-2xl">{app.name}</h3>
			{#if selected === 0}
				<label class="flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-300">
					Notice due within
					<select bind:value={windowDays} class="rounded-md border-zinc-700 bg-zinc-900 text-sm">
						{#each [14, 30, 60] as days (days)}<option value={days}>{days} days</option>{/each}
					</select>
				</label>
				<ul class="mt-4" aria-live="polite">
					{#each customers.filter((customer) => customer.days <= windowDays) as customer (customer.name)}
						<li class="flex justify-between gap-3 border-t border-zinc-800 py-3 text-sm">
							{customer.name}<span class="shrink-0 text-slate-300">In {customer.days} days</span>
						</li>
					{/each}
				</ul>
			{:else if selected === 1}
				<div class="grid gap-4 sm:grid-cols-2">
					<label class="text-sm text-zinc-300">
						Revenue (€)<input
							type="number"
							min="0"
							step="any"
							bind:value={revenue}
							class="mt-2 w-full rounded-md border-zinc-700 bg-zinc-900"
						/>
					</label>
					<label class="text-sm text-zinc-300">
						Direct costs (€)<input
							type="number"
							min="0"
							step="any"
							bind:value={costs}
							class="mt-2 w-full rounded-md border-zinc-700 bg-zinc-900"
						/>
					</label>
				</div>
				<output class="mt-5 block text-lg text-slate-200">
					{revenue && revenue > 0 && costs !== undefined && costs >= 0
						? 'Gross margin ' + ((1 - costs / revenue) * 100).toFixed(1) + '%'
						: 'Enter positive revenue and non-negative costs.'}
				</output>
			{:else}
				{#each tasks as task (task)}
					<label
						class="flex cursor-pointer items-center gap-3 border-t border-zinc-800 py-3 text-sm"
					>
						<input
							type="checkbox"
							class="rounded border-zinc-600 bg-zinc-900 text-slate-600"
							value={task}
							bind:group={completed}
						/>{task}
					</label>
				{/each}
				<progress
					aria-label="Handover progress"
					class="mt-3 h-1 w-full accent-slate-300"
					value={completed.length}
					max={tasks.length}
				></progress>
			{/if}
		</div>
	</div>
</div>
