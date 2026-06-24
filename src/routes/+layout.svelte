<script lang="ts">
	import '../app.css';
	import { goto } from '$app/navigation';
	import { isNative, isMobileViewport } from '$lib/platform';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		function syncRoute() {
			const onMobile = isNative() || isMobileViewport();
			const path = window.location.pathname;

			if (onMobile && path === '/') {
				goto('/m', { replaceState: true });
			} else if (!onMobile && path.startsWith('/m')) {
				goto('/', { replaceState: true });
			}
		}

		syncRoute();

		const mq = window.matchMedia('(max-width: 767px)');
		mq.addEventListener('change', syncRoute);

		return () => mq.removeEventListener('change', syncRoute);
	});
</script>

<svelte:head>
	<title>Agenda Demo</title>
</svelte:head>

{@render children()}
