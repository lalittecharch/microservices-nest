import { NestFactory } from '@nestjs/core';
import { SearchModule } from './search.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  process.title = 'search';
  const logger = new Logger('SearchBootstrap');
  // const port = Number(process.env.SEARCH_TCP_PORT) || 4013;

  const rmqurl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
  const search_queue = process.env.SEARCH_QUEUE || 'search_queue';

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    SearchModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [rmqurl],
        queue: search_queue,
        queueOptions: {
          durable: false,
        },
      },
    },
  );
  await app.listen();
  logger.log(
    `Search microservice is connected to RabbitMQ with queue ${search_queue} via ${rmqurl} `,
  );
}
bootstrap();
