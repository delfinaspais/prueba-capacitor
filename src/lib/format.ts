export function formatFechaHM(iso: string): string {
	const date = new Date(iso);
	return date.toLocaleString('es-AR', {
		day: '2-digit',
		month: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	});
}

export function estadoBadgeClass(estado: string): string {
	return estado === 'activo' ? 'badge badge-success' : 'badge badge-warning';
}

export function estadoLabel(estado: string): string {
	return estado === 'activo' ? 'Activo' : 'Pendiente';
}
