import type { ICellRendererParams } from 'ag-grid-community';
import { estadoLabel } from './format';

export function estadoCellRenderer(params: ICellRendererParams) {
	const estado = String(params.value ?? '');
	const badgeClass = estado === 'activo' ? 'badge badge-success' : 'badge badge-warning';
	const el = document.createElement('span');
	el.className = badgeClass;
	el.textContent = estadoLabel(estado);
	return el;
}

export function accionesCellRenderer(params: ICellRendererParams) {
	const id = params.data?.id ?? '';
	const label = params.data?.paciente ?? params.data?.nombre ?? id;

	const wrap = document.createElement('div');
	wrap.className = 'flex gap-1';

	const verBtn = document.createElement('button');
	verBtn.type = 'button';
	verBtn.className = 'btn btn-ghost btn-xs';
	verBtn.textContent = 'Ver';
	verBtn.addEventListener('click', (e) => {
		e.stopPropagation();
		alert(`Ver ${id} — ${label}`);
	});

	const editBtn = document.createElement('button');
	editBtn.type = 'button';
	editBtn.className = 'btn btn-ghost btn-xs';
	editBtn.textContent = 'Editar';
	editBtn.addEventListener('click', (e) => {
		e.stopPropagation();
		alert(`Editar ${id} — ${label}`);
	});

	wrap.append(verBtn, editBtn);
	return wrap;
}
