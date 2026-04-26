import { NestFactory } from '@nestjs/core';
import { MediaModule } from './media.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  process.title = 'media';
  const logger = new Logger('MediaBootstrap');

  // const port = Number(process.env.MEDIA_TCP_PORT) || 4012;
  const rmqurl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
  const media_queue = process.env.MEDIA_QUEUE || 'media_queue';

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    MediaModule,
    {
      transport: Transport.RMQ, // Transport.TCP
      options: {
        urls: [rmqurl],
        queue: media_queue,
        queueOptions: {
          durable: false,
        },
      },
    },
  );
  await app.listen();
  logger.log(
    `Media microservice is connected to RabbitMQ with queue ${media_queue} via ${rmqurl} `,
  );
}
bootstrap();
