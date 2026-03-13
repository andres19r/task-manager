import { Routes } from '@angular/router';

export const TASKS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/task-list/task-list').then((m) => m.TaskList),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/task-detail/task-detail').then((m) => m.TaskDetail),
  },
];
