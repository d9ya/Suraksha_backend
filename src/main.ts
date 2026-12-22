import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  await app.listen(process.env.PORT ?? 8080);

  console.log('Suraksha backend is running!');
  console.log('http://localhost:8080/api/v1');
}

await bootstrap();