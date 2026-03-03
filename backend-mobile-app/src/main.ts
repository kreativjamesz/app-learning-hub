import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Global exception filter for comprehensive error handling
  app.useGlobalFilters(new GlobalExceptionFilter());
  
  // Global validation pipe for input validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      forbidNonWhitelisted: true, // Throw errors for non-whitelisted properties
      transform: true, // Transform payloads to DTO types
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  
  app.enableCors(); // Essential for allowing cross-origin requests
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
