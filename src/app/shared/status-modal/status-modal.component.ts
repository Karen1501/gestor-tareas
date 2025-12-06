import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-status-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './status-modal.component.html',
  styleUrl: './status-modal.component.css'
})
export class StatusModalComponent {
  @Input() task!: Task;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<string>();

  selectedStatus: string = "";

  isExpired(): boolean {
    const today = new Date().setHours(0, 0, 0, 0);
    const due = new Date(this.task.dueDate).setHours(0, 0, 0, 0);
    return due < today;
  }

  get allowedStatuses(): string[] {
    if (this.isExpired()) return [];

    switch (this.task.status) {
      case "Creada":
        return ["En Proceso", "Cancelada"];
      case "En Proceso":
        return ["Terminada", "Cancelada"];
      default:
        return []; 
    }
  }

  get noOptions(): boolean {
    return this.allowedStatuses.length === 0;
  }

  confirmChange() {
    if (!this.selectedStatus || this.noOptions) return;
    this.confirm.emit(this.selectedStatus);
  }

  formatStatus(status: string) {
    return status.toLowerCase().replace(/ /g, '-');
  }
}
