export type Estado = 'activo' | 'pendiente';

export interface Turno {
	id: string;
	paciente: string;
	hora: string;
	profesional: string;
	estado: Estado;
}

export interface Paciente {
	id: string;
	nombre: string;
	dni: string;
	ultimaVisita: string;
	obraSocial: string;
	estado: Estado;
}

export const turnos: Turno[] = [
	{
		id: 'T001',
		paciente: 'María González',
		hora: '2026-06-18T08:30:00',
		profesional: 'Dr. Pérez',
		estado: 'activo'
	},
	{
		id: 'T002',
		paciente: 'Juan Rodríguez',
		hora: '2026-06-18T09:00:00',
		profesional: 'Dra. López',
		estado: 'pendiente'
	},
	{
		id: 'T003',
		paciente: 'Ana Martínez',
		hora: '2026-06-18T09:30:00',
		profesional: 'Dr. Pérez',
		estado: 'activo'
	},
	{
		id: 'T004',
		paciente: 'Carlos Fernández',
		hora: '2026-06-18T10:00:00',
		profesional: 'Dr. Ruiz',
		estado: 'pendiente'
	},
	{
		id: 'T005',
		paciente: 'Laura Sánchez',
		hora: '2026-06-18T10:30:00',
		profesional: 'Dra. López',
		estado: 'activo'
	},
	{
		id: 'T006',
		paciente: 'Pedro Díaz',
		hora: '2026-06-18T11:00:00',
		profesional: 'Dr. Ruiz',
		estado: 'pendiente'
	},
	{
		id: 'T007',
		paciente: 'Sofía Torres',
		hora: '2026-06-18T11:30:00',
		profesional: 'Dr. Pérez',
		estado: 'activo'
	},
	{
		id: 'T008',
		paciente: 'Diego Romero',
		hora: '2026-06-18T12:00:00',
		profesional: 'Dra. López',
		estado: 'pendiente'
	}
];

export const pacientes: Paciente[] = [
	{
		id: 'P001',
		nombre: 'María González',
		dni: '30123456',
		ultimaVisita: '2026-06-15T14:00:00',
		obraSocial: 'OSDE',
		estado: 'activo'
	},
	{
		id: 'P002',
		nombre: 'Juan Rodríguez',
		dni: '28987654',
		ultimaVisita: '2026-06-14T10:30:00',
		obraSocial: 'Swiss Medical',
		estado: 'pendiente'
	},
	{
		id: 'P003',
		nombre: 'Ana Martínez',
		dni: '32456789',
		ultimaVisita: '2026-06-13T16:00:00',
		obraSocial: 'Galeno',
		estado: 'activo'
	},
	{
		id: 'P004',
		nombre: 'Carlos Fernández',
		dni: '27654321',
		ultimaVisita: '2026-06-12T09:00:00',
		obraSocial: 'OSDE',
		estado: 'pendiente'
	},
	{
		id: 'P005',
		nombre: 'Laura Sánchez',
		dni: '35111222',
		ultimaVisita: '2026-06-11T11:30:00',
		obraSocial: 'Medicus',
		estado: 'activo'
	},
	{
		id: 'P006',
		nombre: 'Pedro Díaz',
		dni: '29888777',
		ultimaVisita: '2026-06-10T15:00:00',
		obraSocial: 'Swiss Medical',
		estado: 'pendiente'
	},
	{
		id: 'P007',
		nombre: 'Sofía Torres',
		dni: '33444555',
		ultimaVisita: '2026-06-09T08:30:00',
		obraSocial: 'Galeno',
		estado: 'activo'
	},
	{
		id: 'P008',
		nombre: 'Diego Romero',
		dni: '26666777',
		ultimaVisita: '2026-06-08T13:00:00',
		obraSocial: 'OSDE',
		estado: 'pendiente'
	}
];
