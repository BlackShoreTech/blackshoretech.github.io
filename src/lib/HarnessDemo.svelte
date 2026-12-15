<script lang="ts">
	let status = $state<'pending' | 'approved' | 'cancelled' | 'duplicate'>('pending');
	const steps = $derived([
		{ name: 'Check identity', detail: 'Account manager · CRM write access' },
		{ name: 'Read renewal terms', detail: '31 March 2027 · 90 days’ notice' },
		{ name: 'Calculate reminder', detail: 'Notice due 31 December · Alert 14 days earlier' },
		{
			name: 'Check CRM',
			detail:
				status === 'duplicate'
					? 'Existing reminder found for 17 December 2026'
					: 'No existing reminder for this renewal'
		}
	]);
</script>

<div class="border border-zinc-800 bg-black p-6 font-sans sm:p-8">
	<p class="mb-6 text-sm text-zinc-400">Simulated agent run · Northquay Freight</p>
	<ol>
		{#each steps as step, i (step.name)}
			<li style:--delay="{i * 400}ms" class="relative ml-2 border-l border-slate-700 pb-6 pl-6">
				<span
					class="marker absolute top-1 -left-[7px] size-[13px] rounded-full border border-slate-300 bg-slate-900"
				></span>
				{step.name}
				<p class="mt-1 text-sm text-zinc-400">{step.detail}</p>
			</li>
		{/each}
	</ol>
	<div class="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
		<div aria-live="polite">
			{#if status === 'pending'}
				<p>Create a CRM reminder for 17 December 2026?</p>
			{:else if status === 'approved'}
				<p>Reminder added for 17 December 2026.</p>
				<p class="mt-2 text-sm text-slate-300">
					Activity log · Account manager approved · CRM task created
				</p>
			{:else if status === 'duplicate'}
				<p>The reminder already exists. The agent skipped the write to avoid a duplicate.</p>
			{:else}
				<p>Request declined. No reminder created.</p>
			{/if}
		</div>
		<div class="mt-4 flex flex-wrap gap-3 text-sm">
			{#if status === 'pending'}
				<button type="button" onclick={() => (status = 'approved')} class="bg-slate-200 text-black">
					Approve
				</button>
				<button type="button" onclick={() => (status = 'cancelled')}>Decline</button>
			{:else}
				{#if status === 'approved'}
					<button type="button" onclick={() => (status = 'duplicate')}>Run again</button>
				{/if}
				<button type="button" onclick={() => (status = 'pending')}>Reset example</button>
			{/if}
		</div>
	</div>
</div>

<style>
	button {
		cursor: pointer;
		border: 1px solid #64748b;
		border-radius: 0.35rem;
		padding: 0.5rem 1rem;
	}
	button:hover {
		border-color: white;
	}
	@media (prefers-reduced-motion: no-preference) {
		:global(.is-visible) .marker {
			animation: signal 800ms var(--delay) both;
		}
		@keyframes signal {
			0% {
				background: #0f172a;
			}
			50% {
				box-shadow: 0 0 18px 4px #bcd6ff88;
			}
			100% {
				background: #cbd5e1;
			}
		}
	}
</style>
