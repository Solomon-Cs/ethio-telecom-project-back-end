// ../main.ts

import { HttpAdapterHost, NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { PrismaClientExceptionFilter } from './prisma-client-exception/prisma-client-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const { httpAdapter } = app.get(HttpAdapterHost);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.useGlobalFilters(new PrismaClientExceptionFilter(httpAdapter));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // ✅ Add global prefix 'api'
  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('Finance Tracker API ')
    .setDescription(
      'Personal Finance Tracker Backend Documentation Version 0.1',
    )
    .setVersion('0.1')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // CORS configuration to allow requests from the frontend
  app.enableCors({
    origin: [
      'http://localhost:9002',
      'https://fin-tracker-umber-tau.vercel.app',
      'https://personal-finance-tracker-iota-brown.vercel.app',
    ], // Allow requests from this origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allowed HTTP methods
    credentials: true, // Allow cookies and authentication headers
  });

  // Sort tags alphabetically
  if (document.tags) {
    document.tags.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Sort paths alphabetically by tag name
  const sortedPaths: Record<string, any> = {};
  Object.keys(document.paths)
    .sort((a, b) => {
      const tagA = document.paths[a][Object.keys(document.paths[a])[0]].tags[0];
      const tagB = document.paths[b][Object.keys(document.paths[b])[0]].tags[0];
      return tagA.localeCompare(tagB);
    })
    .forEach((key) => {
      sortedPaths[key] = document.paths[key];
    });

  document.paths = sortedPaths;

  SwaggerModule.setup('docs', app, document);

  await app.listen(7001);
}
bootstrap();
