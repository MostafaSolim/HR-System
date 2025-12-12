import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable cookie parser middleware (REQUIRED for reading cookies)
  app.use(cookieParser());
  
  // Enable CORS to accept requests from any origin (any port)
  app.enableCors({
    origin: true, // Allow all origins
    credentials: true,
  });

  // I added swagger sam7oony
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
}
bootstrap();