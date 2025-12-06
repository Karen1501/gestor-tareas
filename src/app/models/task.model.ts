export interface Task {
    id?: string;
    title: string;
    description: string;
    status: 'Creada' | 'En Proceso' | 'Terminada' | 'Cancelada';
    priority: 'Baja' | 'Media' | 'Alta';
    dueDate: string;
}