<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		children: Snippet;
		class?: string;
	}

	let { title, children, class: className = '' }: Props = $props();
</script>

<div class="card bg-base-100 border-base-300 border shadow-sm {className}">
	<div class="card-body gap-4">
		<h2 class="card-title text-lg">{title}</h2>
		{@render children()}
	</div>
</div>
