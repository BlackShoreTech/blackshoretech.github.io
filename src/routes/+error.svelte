<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head>
	<link href="https://fonts.cdnfonts.com/css/ocra" rel="stylesheet" />
</svelte:head>

<main class="min-h-screen text-zinc-100">
	<div class="container mx-auto px-4 py-16">
		<div class="mx-auto max-w-4xl text-center">
			<div class="neon-border bg-zinc-900/80 p-8 backdrop-blur-xs">
				<h1 class="mb-4 text-8xl font-bold text-blue-400">{page.status}</h1>
				<p class="mb-8 text-xl text-zinc-300">
					{page.error?.message || 'An unexpected error occurred'}
				</p>
				<a
					href={resolve('/')}
					class="font-ibm inline-block border border-blue-500/50 bg-zinc-900 px-8 py-3 text-xl font-semibold text-zinc-50 transition-all hover:border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
				>
					Return Home
				</a>
			</div>
		</div>
	</div>
</main>

<style>
	main,
	main :global(*) {
		font-family: 'OCR A', 'OCR A Std', monospace;
		letter-spacing: 0.05em;
	}

	.neon-border {
		position: relative;
		border: 1px solid rgb(59 130 246 / 0.5);
		box-shadow: 0 0 15px rgb(59 130 246 / 0.2);
	}

	.neon-border::after {
		content: '';
		position: absolute;
		inset: -2px;
		background: linear-gradient(45deg, rgb(59 130 246 / 0.5), transparent 60%);
		z-index: -1;
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.neon-border:hover::after {
		opacity: 1;
	}
</style>
