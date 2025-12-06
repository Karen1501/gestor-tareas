import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Auth, user } from '@angular/fire/auth';
import { Task } from '../models/task.model';
import { Observable, of, firstValueFrom, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private firestore = inject(Firestore);
  private auth = inject(Auth);

  getAll(): Observable<Task[]> {
    return user(this.auth).pipe(
      switchMap(u => {
        if (!u) return of([]);

        const ref = collection(this.firestore, `users/${u.uid}/tasks`);
        return collectionData(ref, { idField: 'id' }) as Observable<Task[]>;
      })
    );
  }

  async add(task: Task) {
    const u = await firstValueFrom(user(this.auth));
    if (!u) throw new Error("Usuario no autenticado");

    const ref = collection(this.firestore, `users/${u.uid}/tasks`);
    return addDoc(ref, task);
  }

  async delete(taskId: string) {
    const u = await firstValueFrom(user(this.auth));
    if (!u) throw new Error("Usuario no autenticado");

    const ref = doc(this.firestore, `users/${u.uid}/tasks/${taskId}`);
    return deleteDoc(ref);
  }

  async updateStatus(taskId: string, newStatus: Task['status']) {
    const u = await firstValueFrom(user(this.auth));
    if (!u) throw new Error("Usuario no autenticado");

    const ref = doc(this.firestore, `users/${u.uid}/tasks/${taskId}`);
    return updateDoc(ref, { status: newStatus });
  }
}
