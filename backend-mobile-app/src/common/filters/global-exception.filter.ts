import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: HttpStatus;
    let message: string;
    let details: any;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
        details = null;
      } else {
        message = (exceptionResponse as any).message || exception.message;
        details = (exceptionResponse as any).details || null;
      }

      this.logger.error(
        `${request.method} ${request.url} - Status: ${status} - Message: ${message}`,
        exception.stack,
      );
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
      details = null;

      this.logger.error(
        `${request.method} ${request.url} - Status: ${status}`,
        (exception as Error).stack,
      );
    }

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message,
      details,
    };

    // Log the full error details for debugging
    console.error('--- 🌐 BACKEND ERROR ---');
    console.error(`Request: ${request.method} ${request.url}`);
    console.error(`Status: ${status}`);
    console.error(`Response:`, JSON.stringify(errorResponse, null, 2));
    
    if (status >= 500) {
      console.error('💥 Server Error - Check application logs for stack trace');
    } else if (status === 400) {
      console.error('📝 Validation Error - Check request data');
    } else if (status === 401) {
      console.error('🔐 Authentication Error');
    } else if (status === 403) {
      console.error('🚫 Authorization Error');
    } else if (status === 404) {
      console.error('🔍 Not Found - Endpoint does not exist');
    }

    response.status(status).json(errorResponse);
  }
}
