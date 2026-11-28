import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Menghapus properti yang tidak didefinisikan di DTO
      transform: true, // Otomatis mengubah tipe payload sesuai DTO
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
