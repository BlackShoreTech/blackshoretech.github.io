<script lang="ts">
	import { onMount } from 'svelte';
	import { BLEED_EM, ChromeText } from './chrome';

	let { text }: { text: string } = $props();

	const words = $derived(text.split(' '));

	let canvas: HTMLCanvasElement;
	let wordEls: HTMLElement[] = $state([]);
	let ready = $state(false);

	onMount(() => {
		let chrome: ChromeText | undefined;
		let cancelled = false;

		document.fonts.ready.then(() => {
			if (cancelled) return;
			try {
				chrome = new ChromeText(canvas, wordEls);
				ready = true;
			} catch {
				ready = false;
			}
		});

		return () => {
			cancelled = true;
			chrome?.destroy();
		};
	});
</script>

<span class="relative inline-block">
	<span class={ready ? 'text-transparent' : 'silver-text'}>
		{#each words as word, i (i)}
			<span bind:this={wordEls[i]}>{word}</span>{i < words.length - 1 ? ' ' : ''}
		{/each}
	</span>
	<canvas
		bind:this={canvas}
		aria-hidden="true"
		class="pointer-events-none absolute {ready ? 'visible' : 'invisible'}"
		style="left: -{BLEED_EM}em; top: -{BLEED_EM}em; width: calc(100% + {BLEED_EM *
			2}em); height: calc(100% + {BLEED_EM * 2}em);"
	></canvas>
</span>
