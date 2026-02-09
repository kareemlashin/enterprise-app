import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const storage = inject(StorageService);
  const tokens = storage.getItem<{ accessToken: string }>('auth_tokens');

  if (tokens?.accessToken) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${tokens.accessToken}`,
      },
    });
    return next(cloned);
  }

  return next(req);
};
