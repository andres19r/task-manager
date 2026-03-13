import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TaskService } from '../../features/tasks/services/task-service';
import { catchError, map, of } from 'rxjs';

export const taskExistsGuard: CanActivateFn = (route, state) => {
  const taskService = inject(TaskService);
  const router = inject(Router);
  const id = route.paramMap.get('id');

  if (id) {
    return taskService.getTaskById(id).pipe(
      map((_) => true),
      catchError(() => of(router.createUrlTree(['/tasks']))),
    );
  }

  return router.createUrlTree(['/tasks']);
};
