import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { LoggerService } from '../services/logger.service';

export const errorHandlingInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const logger = inject(LoggerService);

  return next(req).pipe(
    catchError((error) => {
      switch (error.status) {
        case 401:
          logger.warn('Unauthorized request, redirecting to login');
          router.navigate(['/auth/login']);
          break;
        case 403:
          logger.warn('Forbidden request');
          router.navigate(['/forbidden']);
          break;
        case 404:
          logger.warn('Resource not found', error.url);
          break;
        case 500:
          logger.error('Server error', error);
          break;
        default:
          logger.error('HTTP error', error);
      }
      return throwError(() => error);
    })
  );
};
