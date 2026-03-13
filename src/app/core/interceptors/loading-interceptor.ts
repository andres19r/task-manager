import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Inicio: ', req.method, req.url);

  return next(req).pipe(finalize(() => console.log('Terminó: ', req.method, req.url)));
};
