import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpErrorResponse,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../auth/auth';
import { catchError, switchMap, throwError } from 'rxjs';

export const jwtInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const auth = inject(AuthService);
  const token = auth.getToken();

  if (token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      // 🔹 No intentar refresh para login o refresh
      if (
        err.status === 401 &&
        !req.url.endsWith('/auth/login') &&
        !req.url.endsWith('/auth/refresh')
      ) {
        return auth.refreshToken().pipe(
          switchMap((res) => {
            auth.saveToken(res.token);
            const retryReq = req.clone({ setHeaders: { Authorization: `Bearer ${res.token}` } });
            return next(retryReq);
          }),
          catchError(() => {
            auth.logout(); // Si falla refresh, fuerza logout
            return throwError(() => err);
          }),
        );
      }
      return throwError(() => err);
    }),
  );
};
