<script lang="ts">
	import type { ColDef } from 'ag-grid-community';
	import AgGridClient from '$lib/components/AgGridClient.svelte';
	import DataCard from '$lib/components/DataCard.svelte';
	import { pacientes, turnos } from '$lib/data/mock';
	import { formatFechaHM } from '$lib/format';
	import { accionesCellRenderer, estadoCellRenderer } from '$lib/grid-helpers';

	const turnoColumnDefs: ColDef[] = [
		{ field: 'paciente', headerName: 'Paciente' },
		{
			field: 'hora',
			headerName: 'Hora',
			valueFormatter: (p) => formatFechaHM(String(p.value ?? ''))
		},
		{ field: 'profesional', headerName: 'Profesional' },
		{
			field: 'estado',
			headerName: 'Estado',
			cellRenderer: estadoCellRenderer,
			maxWidth: 130
		},
		{
			headerName: 'Acciones',
			cellRenderer: accionesCellRenderer,
			sortable: false,
			filter: false,
			maxWidth: 160
		}
	];

	const pacienteColumnDefs: ColDef[] = [
		{ field: 'nombre', headerName: 'Nombre' },
		{ field: 'dni', headerName: 'DNI', maxWidth: 120 },
		{
			field: 'ultimaVisita',
			headerName: 'Última visita',
			valueFormatter: (p) => formatFechaHM(String(p.value ?? ''))
		},
		{ field: 'obraSocial', headerName: 'Obra social' },
		{
			field: 'estado',
			headerName: 'Estado',
			cellRenderer: estadoCellRenderer,
			maxWidth: 130
		},
		{
			headerName: 'Acciones',
			cellRenderer: accionesCellRenderer,
			sortable: false,
			filter: false,
			maxWidth: 160
		}
	];
</script>

<div class="bg-base-200 min-h-screen">
	<div class="navbar bg-base-100 border-base-300 border-b px-4 shadow-sm">
		<div class="flex-1">
			<span class="text-xl font-bold">Agenda Demo</span>
			<span class="badge badge-ghost ml-2 hidden sm:inline">Web</span>
		</div>
		<a href="/m" class="btn btn-ghost btn-sm md:hidden">Vista mobile</a>
	</div>

	<main class="mx-auto max-w-7xl p-4 md:p-6">
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
			<DataCard title="Turnos de hoy">
				<AgGridClient rowData={turnos} columnDefs={turnoColumnDefs} />
			</DataCard>

			<DataCard title="Pacientes recientes">
				<AgGridClient rowData={pacientes} columnDefs={pacienteColumnDefs} />
			</DataCard>
		</div>
	</main>
</div>
