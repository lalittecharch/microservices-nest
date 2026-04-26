import { NestFactory } from '@nestjs/core';
import { CatalogModule } from './catalog.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'catalog';
  const logger = new Logger('CatalogBootstrap');
  // const port = Number(process.env.CATALOG_TCP_PORT) || 4011;
  const rmqurl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
  const catalog_queue = process.env.CATALOG_QUEUE || 'catalog_queue';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    CatalogModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [rmqurl],
        queue: catalog_queue,
        queueOptions: {
          durable: false,
        },
      },
    },
  );

  app.enableShutdownHooks();

  await app.listen();

  logger.log(
    `Catalog microservice is connected to RabbitMQ with queue ${catalog_queue} via ${rmqurl} `,
  );
}
bootstrap();
