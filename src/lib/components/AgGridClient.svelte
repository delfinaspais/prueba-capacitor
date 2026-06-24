<script lang="ts">
	import type { ColDef, GridOptions, GridTheme, Module } from 'ag-grid-community';
	import { onMount } from 'svelte';

	interface Props {
		rowData: unknown[];
		columnDefs: ColDef[];
		class?: string;
	}

	let { rowData, columnDefs, class: className = '' }: Props = $props();

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	let AgGrid = $state<any>(null);
	let modules = $state<Module[]>([]);
	let theme = $state<GridTheme | undefined>(undefined);

	const gridOptions: GridOptions = $derived({
		columnDefs,
		defaultColDef: {
			sortable: true,
			filter: true,
			resizable: true,
			flex: 1,
			minWidth: 100
		},
		domLayout: 'autoHeight',
		suppressCellFocus: true
	});

	onMount(async () => {
		const [gridMod, agMod] = await Promise.all([
			import('ag-grid-svelte5'),
			import('ag-grid-community')
		]);

		AgGrid = gridMod.default;
		modules = [agMod.ClientSideRowModelModule, agMod.CommunityFeaturesModule];
		theme = agMod.themeQuartz;
	});
</script>

<!-- AG Grid: componente web, no nativo, mala UX táctil — solo desktop -->
{#if AgGrid && modules.length}
	<AgGrid
		{rowData}
		{gridOptions}
		{modules}
		{theme}
		gridClass="w-full {className}"
		sizeColumnsToFit={false}
	/>
{:else}
	<div class="text-base-content/60 py-8 text-center text-sm">Cargando tabla…</div>
{/if}
