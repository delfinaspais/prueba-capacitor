<script lang="ts">
	import type { Paciente } from '$lib/data/mock';
	import { estadoBadgeClass, estadoLabel, formatFechaHM } from '$lib/format';

	interface Props {
		pacientes: Paciente[];
	}

	let { pacientes }: Props = $props();

	function ver(paciente: Paciente) {
		alert(`Ver paciente ${paciente.id} — ${paciente.nombre}`);
	}

	function editar(paciente: Paciente) {
		alert(`Editar paciente ${paciente.id} — ${paciente.nombre}`);
	}
</script>

<ul class="flex flex-col gap-3">
	{#each pacientes as paciente (paciente.id)}
		<li class="card bg-base-200 border-base-300 border">
			<div class="card-body gap-3 p-4">
				<div class="flex items-start justify-between gap-2">
					<div>
						<p class="font-semibold">{paciente.nombre}</p>
						<p class="text-base-content/70 text-sm">DNI {paciente.dni}</p>
					</div>
					<span class={estadoBadgeClass(paciente.estado)}>{estadoLabel(paciente.estado)}</span>
				</div>
				<p class="text-base-content/80 text-sm">
					Última visita: {formatFechaHM(paciente.ultimaVisita)}
				</p>
				<p class="text-base-content/80 text-sm">Obra social: {paciente.obraSocial}</p>
				<div class="flex gap-2">
					<button type="button" class="btn btn-primary btn-sm flex-1" onclick={() => ver(paciente)}>
						Ver
					</button>
					<button
						type="button"
						class="btn btn-outline btn-sm flex-1"
						onclick={() => editar(paciente)}
					>
						Editar
					</button>
				</div>
			</div>
		</li>
	{/each}
</ul>
