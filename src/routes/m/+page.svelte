<script lang="ts">
	import PacienteListMobile from '$lib/components/PacienteListMobile.svelte';
	import TurnoListMobile from '$lib/components/TurnoListMobile.svelte';
	import { pacientes, turnos } from '$lib/data/mock';

	let tab = $state<'turnos' | 'pacientes'>('turnos');
</script>

<div role="tablist" class="tabs tabs-boxed bg-base-100 mb-4 justify-center">
	<button
		type="button"
		role="tab"
		class="tab flex-1"
		class:tab-active={tab === 'turnos'}
		onclick={() => (tab = 'turnos')}
	>
		Turnos
	</button>
	<button
		type="button"
		role="tab"
		class="tab flex-1"
		class:tab-active={tab === 'pacientes'}
		onclick={() => (tab = 'pacientes')}
	>
		Pacientes
	</button>
</div>

{#if tab === 'turnos'}
	<section>
		<h2 class="mb-3 text-lg font-semibold">Turnos de hoy</h2>
		<TurnoListMobile {turnos} />
	</section>
{:else}
	<section>
		<h2 class="mb-3 text-lg font-semibold">Pacientes recientes</h2>
		<PacienteListMobile {pacientes} />
	</section>
{/if}
