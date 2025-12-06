import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TaskCardComponent } from "../../shared/task-card/task-card.component";
import { Task } from "../../models/task.model";
import { StatusModalComponent } from "../../shared/status-modal/status-modal.component";
import { DeleteModalComponent } from "../../shared/delete-modal/delete-modal.component";
import { AuthService } from "../../services/auth.service";
import { TaskService } from "../../services/task.service";
import { User } from "firebase/auth";
import { Observable } from "rxjs";
import { Router, RouterModule } from "@angular/router";
import { LogoutModalComponent } from "../../shared/logout-modal/logout-modal.component";

@Component({
    standalone: true,
    selector: 'app-dashboard',
    imports: [
        CommonModule, 
        FormsModule, 
        TaskCardComponent, 
        StatusModalComponent, 
        DeleteModalComponent, 
        RouterModule,
        LogoutModalComponent
    ],
    templateUrl:'./dashboard.component.html',
    styleUrl:'./dashboard.component.css'
})
export class DashboardComponent implements OnInit {

    user$: Observable<User | null>;
    tareasFiltradas$!: Observable<Task[]>;

    tareas: Task[] = [];

    selectedTask: Task | null = null;
    deleteTask: Task | null = null;

    estadoFiltro: string = "";
    prioridadFiltro: string = "";

    constructor(
        private auth: AuthService,
        private taskService: TaskService,
        private router: Router
    ) {
        this.user$ = this.auth.user$ as Observable<User | null>;
    }

    ngOnInit() {
        this.user$.subscribe(user => {
            if (user) {
            this.taskService.getAll().subscribe({
                next: tasks => this.tareas = tasks,
                error: err => console.error("Error cargando tareas:", err)
            });
            }
        });
    }

    goToCreate() {
        this.router.navigate(['/create-task']);
    }

    logout() {
        this.auth.logout();
    }
    
    get tareasFiltradas(): Task[] {
        return this.tareas.filter(tarea => {
            const coincideEstado =
                !this.estadoFiltro || tarea.status === this.estadoFiltro;

            const coincidePrioridad =
                !this.prioridadFiltro || tarea.priority === this.prioridadFiltro;

            return coincideEstado && coincidePrioridad;
        });
    }

    openModal(tarea: Task) {
        this.selectedTask = tarea;
    }

    closeModal() {
        this.selectedTask = null;
    }

    async confirmStatus(newStatus: string) {
        if (!this.selectedTask || !this.selectedTask['id']) return;

        try {
            await this.taskService.updateStatus(this.selectedTask['id'], newStatus as Task['status']);
        } catch (error) {
            console.error("Error al actualizar estado:", error);
        }

        this.closeModal();
    }

    openDeleteModal(tarea: Task) {
        this.deleteTask = tarea;
    }

    async confirmDelete() {
        if (!this.deleteTask || !this.deleteTask['id']) return;

        try {
            await this.taskService.delete(this.deleteTask['id']);
        } catch (error) {
            console.error("Error al eliminar:", error);
        }

        this.deleteTask = null;
    }

    cancelDelete() {
        this.deleteTask = null;
    }

    showLogoutModal = false;

    openLogoutModal() {
        this.showLogoutModal = true;
    }

    closeLogoutModal() {
        this.showLogoutModal = false;
    }

    confirmLogout() {
        this.auth.logout();
    }
}
