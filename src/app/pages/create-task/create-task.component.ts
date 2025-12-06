import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  standalone: true,
  selector: 'app-create-task',
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css'
})
export class CreateTaskComponent {

  today = new Date().toISOString().split('T')[0];

  form = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(100)
    ]),
    description: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(200)
    ]),
    dueDate: new FormControl('', [
      Validators.required,
      this.noPastDateValidator.bind(this)
    ]),
    priority: new FormControl('', Validators.required)
  });

  constructor(
    private router: Router,
    private taskService: TaskService
  ) {}

  noPastDateValidator(control: AbstractControl) {
    if (!control.value) return null;

    const selected = new Date(control.value).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);

    return selected < today ? { pastDate: true } : null;
  }

  async onSubmit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    const task: Task = {
      title: this.form.value.title!,
      description: this.form.value.description!,
      dueDate: this.form.value.dueDate!,
      priority: this.form.value.priority as "Baja" | "Media" | "Alta",
      status: "Creada"
    };

    try {
      await this.taskService.add(task);
      this.router.navigate(['/dashboard']);
      this.router.navigate(['/dashboard']);
    } catch (error) {
      console.error("Error creando tarea:", error);
    }
  }

  cancel() {
    this.router.navigate(['/dashboard']);
  }
}
