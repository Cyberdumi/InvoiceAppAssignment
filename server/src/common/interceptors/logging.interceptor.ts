import {Injectable,NestInterceptor,ExecutionContext,CallHandler,Logger,} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request, Response } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const { method, url, body, query, params } = request;
    const userAgent = request.get('User-Agent') || '';
    const ip = request.ip;

    const now = Date.now();

    this.logger.log(
      `📥 ${method} ${url} - ${userAgent} ${ip}`,
    );

    if (process.env.NODE_ENV !== 'production') {
      this.logger.debug(`Request Body: ${JSON.stringify(body)}`);
      this.logger.debug(`Query Params: ${JSON.stringify(query)}`);
      this.logger.debug(`Route Params: ${JSON.stringify(params)}`);
    }

    return next.handle().pipe(
      tap({
        next: (responseBody) => {
          const { statusCode } = response;
          const duration = Date.now() - now;
          
          this.logger.log(
            `📤 ${method} ${url} ${statusCode} - ${duration}ms`,
          );

          if (process.env.NODE_ENV !== 'production' && responseBody) {
            const safeResponse = this.sanitizeResponse(responseBody);
            this.logger.debug(`Response: ${JSON.stringify(safeResponse)}`);
          }
        },
        error: (error) => {
          const { statusCode } = response;
          const duration = Date.now() - now;
          
          this.logger.error(
            `❌ ${method} ${url} ${statusCode || 500} - ${duration}ms - Error: ${error.message}`,
          );
        },
      }),
    );
  }

  private sanitizeResponse(response: any): any {
    if (typeof response !== 'object' || response === null) {
      return response;
    }

    const sanitized = { ...response };
    const sensitiveFields = ['password', 'access_token', 'token', 'secret'];
    sensitiveFields.forEach(field => {
      if (sanitized[field]) {
        sanitized[field] = '[REDACTED]';
      }
    });

    return sanitized;
  }
}