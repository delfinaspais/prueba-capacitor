<script lang="ts">
	import type { Turno } from '$lib/data/mock';
	import { estadoBadgeClass, estadoLabel, formatFechaHM } from '$lib/format';

	interface Props {
		turnos: Turno[];
	}

	let { turnos }: Props = $props();

	function ver(turno: Turno) {
		alert(`Ver turno ${turno.id} — ${turno.paciente}`);
	}

	function editar(turno: Turno) {
		alert(`Editar turno ${turno.id} — ${turno.paciente}`);
	}
</script>

<ul class="flex flex-col gap-3">
	{#each turnos as turno (turno.id)}
		<li class="card bg-base-200 border-base-300 border">
			<div class="card-body gap-3 p-4">
				<div class="flex items-start justify-between gap-2">
					<div>
						<p class="font-semibold">{turno.paciente}</p>
						<p class="text-base-content/70 text-sm">{formatFechaHM(turno.hora)}</p>
					</div>
					<span class={estadoBadgeClass(turno.estado)}>{estadoLabel(turno.estado)}</span>
				</div>
				<p class="text-base-content/80 text-sm">Profesional: {turno.profesional}</p>
				<div class="flex gap-2">
					<button type="button" class="btn btn-primary btn-sm flex-1" onclick={() => ver(turno)}>
						Ver
					</button>
					<button type="button" class="btn btn-outline btn-sm flex-1" onclick={() => editar(turno)}>
						Editar
					</button>
				</div>
			</div>
		</li>
	{/each}
</ul>
