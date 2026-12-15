<script lang="ts">
	import { onMount } from 'svelte';
	import { Scene } from './scene';

	let el: HTMLDivElement;

	onMount(() => {
		const scene = new Scene({ el });
		return () => scene.destroy();
	});
</script>

<div bind:this={el}></div>
