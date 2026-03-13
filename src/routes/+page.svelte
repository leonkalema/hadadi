<script lang="ts">
	import { onMount } from 'svelte';

	let players: Array<{ id: number; name: string; position: string }> = [];
	let loading = true;

	onMount(async () => {
		try {
			const response = await fetch('/api/players/sample');
			if (response.ok) {
				players = await response.json();
			}
		} catch (error) {
			console.error('Failed to load players:', error);
		} finally {
			loading = false;
		}
	});
</script>

<svelte:head>
	<title>Squad Chemistry Scorer | Fantasy Football Tool</title>
	<meta
		name="description"
		content="Analyze player compatibility for your Fantasy Football squad using historical performance data."
	/>
</svelte:head>

<main class="mx-auto min-h-screen max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
	<div class="text-center">
		<h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
			Squad Chemistry Scorer
		</h1>
		<p class="mt-6 text-lg leading-8 text-gray-600">
			Build better Fantasy Football squads with data-driven compatibility insights
		</p>
	</div>

	<section class="mt-16">
		<h2 class="text-2xl font-semibold text-gray-900">Sample Players</h2>
		
		{#if loading}
			<div class="mt-4 text-gray-600">Loading players...</div>
		{:else if players.length > 0}
			<ul class="mt-4 space-y-2">
				{#each players as player (player.id)}
					<li class="rounded-lg border border-gray-200 p-4">
						<span class="font-medium">{player.name}</span>
						<span class="ml-2 text-sm text-gray-500">({player.position})</span>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="mt-4 text-gray-600">No players available</p>
		{/if}
	</section>
</main>
