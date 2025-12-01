import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const request = context.switchToHttp().getRequest();

    console.log(`Incoming request: ${request.method} ${request.url}`);

    return next.handle().pipe(
      tap(() => console.log(`Response sent in: ${Date.now() - now}ms`)),
    );
  }
}
