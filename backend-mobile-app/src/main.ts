import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Essential for allowing cross-origin requests
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
