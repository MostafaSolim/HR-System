import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { runTimeManagementSeeder } from './time-management/seed';
import { getConnectionToken } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { runEmployeeSeeder } from './employee-profile/seed';

async function bootstrap() {
  const app = await NestFactory.create(AppModule , {
        logger: ['log', 'error', 'warn', 'debug', 'verbose']
  });

  app.use(cookieParser());

  app.enableCors({
    origin: true,
    credentials: true,
  });

  const connection = app.get<mongoose.Connection>(getConnectionToken());
  await runTimeManagementSeeder(connection);
  await runEmployeeSeeder(connection);

  //
  //
  //
  const config = new DocumentBuilder()
    .setTitle('API Docs')
    .setDescription('API documentation')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);
  //
  //
  //
  
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}

bootstrap();
