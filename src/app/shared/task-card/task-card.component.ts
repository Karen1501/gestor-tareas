import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  standalone: true,
  selector: 'app-task-card',
  imports: [CommonModule],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css'
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() changeStatus = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  get isOverdue(): boolean {
    const today = new Date().setHours(0, 0, 0, 0);
    const due = new Date(this.task.dueDate).setHours(0, 0, 0, 0);
    return due < today;
  }

  isExpired(): boolean {
    const today = new Date().setHours(0, 0, 0, 0);
    const due = new Date(this.task.dueDate).setHours(0, 0, 0, 0);
    return due < today;
  }

  get priorityColor() {
    return {
      'Baja': 'green',
      'Media': 'orange',
      'Alta': 'red'
    }[this.task.priority];
  }

  get statusClass() {
    return {
      'Creada': 'gray',
      'En Proceso': 'blue',
      'Terminada': 'green',
      'Cancelada': 'red'
    }[this.task.status];
  }

  formatStatus(status: string) {
    return status.toLowerCase().replace(/ /g, '-');
  }

  canChangeStatus(): boolean {
    if (this.task.status === 'Terminada') return false;
    if (this.task.status === 'Cancelada') return false;
    if (this.isExpired()) return false;

    return true;
  }
}
