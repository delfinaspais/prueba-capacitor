<script lang="ts">
	let { children } = $props();
</script>

<div class="bg-base-200 flex min-h-screen flex-col">
	<header class="navbar bg-primary text-primary-content px-4 shadow-md">
		<div class="flex-1">
			<span class="text-lg font-bold">Agenda Demo</span>
		</div>
		<a href="/" class="btn btn-ghost btn-sm hidden md:inline-flex">Vista web</a>
	</header>

	<main class="flex-1 p-4">
		{@render children()}
	</main>
</div>
