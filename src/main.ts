import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import fastifyCors from '@fastify/cors';
import { AppModule } from './AppModule';

/**
 * Функция для запуска приложения, используем fastify вместо экспресс для увеличения производительности
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  // Разрешаем CORS для клиента (Vite dev server)
  await app.register(fastifyCors, { origin: ['*'] }); // Для теста можно задать url клиента http://localhost:5173

  await app.listen(process.env['PORT'] ?? 3000);
}

// Зупасукаем приложение
void bootstrap();
