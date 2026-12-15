<script lang="ts">
	let { visible }: { visible: string[] } = $props();

	const records = [
		{ name: 'Customer', x: 50, y: 13, parent: -1 },
		{ name: 'Project', x: 17, y: 39, parent: 0 },
		{ name: 'Contract', x: 47, y: 49, parent: 0 },
		{ name: 'Invoices', x: 82, y: 34, parent: 0 },
		{ name: 'Amendment', x: 26, y: 79, parent: 2 },
		{ name: 'Costs', x: 74, y: 76, parent: 3 }
	];

	function cluster(seed: number): { x: number; y: number; depth: number }[] {
		return Array.from({ length: 44 }, (_, i: number) => {
			const angle = i * 2.4 + seed;
			const radius = 4 + 19 * (i / 44) ** 1.6;
			return {
				x: radius * Math.cos(angle),
				y: radius * Math.sin(angle) * 0.75,
				depth: 0.5 + 0.45 * Math.sin(angle * 3)
			};
		});
	}

	const clouds = records.map((_, i: number) => cluster(i));
</script>

<div class="field" aria-hidden="true">
	<svg viewBox="0 0 100 100" preserveAspectRatio="none">
		{#each records as record, i (record.name)}
			{@const parent = records[record.parent]}
			<g class:dim={!visible.includes(record.name)}>
				<g transform="translate({record.x} {record.y})">
					<g class="cloud">
						{#each clouds[i] as point, j (j)}
							{@const neighbour = clouds[i][Math.max(0, j - 5)]}
							<line
								x1={point.x}
								y1={point.y}
								x2={neighbour.x}
								y2={neighbour.y}
								stroke="#b6c8dd"
								stroke-opacity={0.22 * point.depth}
							/>
							<circle
								cx={point.x}
								cy={point.y}
								r={0.12 + point.depth * 0.19}
								fill="#deebff"
								opacity={point.depth}
							/>
						{/each}
					</g>
				</g>
				{#if parent}
					<path
						d="M {parent.x} {parent.y} Q {record.x} {parent.y + 8} {record.x} {record.y}"
						pathLength="100"
					/>
				{/if}
			</g>
		{/each}
	</svg>
	{#each records as record (record.name)}
		<div
			class="record"
			class:restricted={!visible.includes(record.name)}
			style:left="{record.x}%"
			style:top="{record.y}%"
		>
			<span>{record.name}</span>
		</div>
	{/each}
</div>

<style>
	.field {
		position: relative;
		width: 100%;
		min-width: 0;
		aspect-ratio: 1.35;
		min-height: 18rem;
		overflow: hidden;
		background: radial-gradient(ellipse at 45% 45%, #131a24, #030405 75%);
	}
	svg {
		width: 100%;
		height: 100%;
		position: absolute;
		inset: 0;
	}
	line {
		vector-effect: non-scaling-stroke;
	}
	g {
		transition: opacity 450ms;
	}
	.dim {
		opacity: 0.14;
	}
	path {
		fill: none;
		stroke: #d0e3ff;
		stroke-width: 0.32;
		stroke-dasharray: 100;
		filter: drop-shadow(0 0 0.8px #93c5fd);
	}
	.record {
		position: absolute;
		width: 14px;
		height: 14px;
		border: 3px solid #293547;
		background: white;
		border-radius: 50%;
		transform: translate(-50%, -50%);
		box-shadow:
			0 0 0 1px #bcd6ff,
			0 0 22px 4px #aaccff77;
	}
	span {
		position: absolute;
		left: 50%;
		top: 20px;
		transform: translateX(-50%);
		background: #06080df5;
		border: 1px solid #354050;
		padding: 3px 6px;
		font: 500 clamp(0.75rem, 1vw, 0.875rem) var(--font-sans);
	}
	.restricted {
		box-shadow: none;
		background: #09090b;
		border: 1px dashed #71717a;
	}
	.restricted span {
		color: #a1a1aa;
		text-decoration: line-through;
		border-color: #27272a;
	}
	@media (prefers-reduced-motion: no-preference) {
		g:not(.dim) > path {
			animation: trace 1s ease-out;
		}
		g:not(.dim) .cloud {
			animation: orbit 60s linear infinite;
			transform-box: fill-box;
			transform-origin: center;
		}
		@keyframes trace {
			from {
				stroke-dashoffset: 100;
			}
		}
		@keyframes orbit {
			to {
				rotate: 360deg;
			}
		}
	}
</style>
