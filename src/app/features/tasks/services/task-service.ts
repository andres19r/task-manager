import { computed, inject, Injectable, signal } from '@angular/core';
import { CreateTaskDto, Task, TaskFilter, TaskPriority } from '../models/task.model';
import { HttpClient } from '@angular/common/http';
import { catchError, finalize, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private _http = inject(HttpClient);
  private _baseUrl = 'http://localhost:3000/tasks';
  private _tasks = signal<Task[]>([]);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);
  private _statusFilter = signal<TaskFilter>('all');
  private _priorityFilter = signal<TaskPriority | 'all'>('all');

  public readonly tasks = this._tasks.asReadonly();
  public readonly loading = this._loading.asReadonly();
  public readonly error = this._error.asReadonly();
  public readonly statusFilter = this._statusFilter.asReadonly();
  public readonly priorityFilter = this._priorityFilter.asReadonly();

  public readonly filteredTasks = computed(() => {
    let tasks = this._tasks();
    if (this._statusFilter() !== 'all') {
      tasks = tasks.filter((task) =>
        this._statusFilter() === 'pending' ? !task.completed : task.completed,
      );
    }
    if (this._priorityFilter() !== 'all') {
      tasks = tasks.filter((task) => task.priority === this._priorityFilter());
    }
    return tasks;
  });
  public readonly pendingCount = computed(
    () => this._tasks().filter((task) => !task.completed).length,
  );
  public readonly completedCount = computed(
    () => this._tasks().filter((task) => task.completed).length,
  );
  public readonly totalCount = computed(() => this._tasks().length);

  changeStatusFilter(newStatus: TaskFilter): void {
    this._statusFilter.set(newStatus);
  }

  changePriorityFilter(newPriority: TaskPriority | 'all'): void {
    this._priorityFilter.set(newPriority);
  }

  loadTasks(): void {
    this._loading.set(true);
    this._http
      .get<Task[]>(this._baseUrl)
      .pipe(
        tap((resp) => {
          this._error.set(null);
          this._tasks.set(resp);
        }),
        catchError(() => {
          this._error.set('An error occurred loading the tasks');
          return [];
        }),
        finalize(() => this._loading.set(false)),
      )
      .subscribe();
  }

  createTask(newTask: CreateTaskDto): Observable<Task> {
    return this._http
      .post<Task>(this._baseUrl, newTask)
      .pipe(tap((task) => this._tasks.update((tasks) => [...tasks, task])));
  }

  toggleTask(taskId: string): void {
    const task = this._tasks().find((task) => task.id === taskId);
    const url = `${this._baseUrl}/${taskId}`;
    if (task) {
      this._http
        .patch<Task>(url, { completed: !task.completed })
        .pipe(
          tap((_) => {
            this._tasks.update((tasks) =>
              tasks.map((currentTask) =>
                currentTask.id === taskId ? { ...task, completed: !task.completed } : currentTask,
              ),
            );
          }),
          catchError(() => {
            this._error.set('An error occurred in toggle task');
            return of(null);
          }),
        )
        .subscribe();
    }
  }

  deleteTask(taskId: string): void {
    const url = `${this._baseUrl}/${taskId}`;
    this._http
      .delete(url)
      .pipe(
        tap((_) => {
          this._tasks.update((tasks) => tasks.filter((currentTask) => currentTask.id !== taskId));
        }),
        catchError(() => {
          this._error.set('An error occurred in delete task');
          return of(null);
        }),
      )
      .subscribe();
  }

  getTaskById(taskId: string): Observable<Task> {
    const url = `${this._baseUrl}/${taskId}`;
    return this._http.get<Task>(url);
  }
}
