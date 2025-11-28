import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AuthService } from './auth/auth.service';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule)
    app.use(cookieParser());
    app.enableCors({
        origin: (origin, callback) => {
            // Allow requests with no origin (like mobile apps, Postman, or same-origin)
            if (!origin) return callback(null, true);
            // In development, allow common localhost origins
            const allowedOrigins = process.env.FRONTEND_URL 
                ? [process.env.FRONTEND_URL]
                : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5173', 'http://localhost:4200', 'http://127.0.0.1:3000', 'http://127.0.0.1:3001'];
            if (allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
                callback(null, true);
            } else {
                callback(new Error('Not allowed by CORS'));
            }
        },
        credentials: true, // Required for cookies to work
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        exposedHeaders: ['Set-Cookie'], // Expose Set-Cookie header
    });

app.use((req, res, next) => {
  req.setTimeout(30000);
  res.setTimeout(30000);
  next();
});

app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
  disableErrorMessages: false,
}));

  const config = new DocumentBuilder()
    .setTitle('Idk why the auth is not working')
    .setVersion('Balabizo')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Paste JWT access token',
        in: 'header',
      },
      'access_token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  const primaryPath = process.env.SWAGGER_PATH ?? 'api';
  const swaggerPaths = new Set([primaryPath, 'api-docs']);
  const swaggerUiAssets = {
    customCssUrl: 'https://unpkg.com/swagger-ui-dist@5/swagger-ui.css',
    customJs: [
      'https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js',
      'https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js',
    ],
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
    },
    customSiteTitle: 'HR System API Docs',
  };
  swaggerPaths.forEach((path) =>
    SwaggerModule.setup(path, app, document, swaggerUiAssets),
  );

  const authService = app.get(AuthService);
  await authService.ensureAdminUser({
    email: process.env.DEFAULT_ADMIN_EMAIL,
    password: process.env.DEFAULT_ADMIN_PASSWORD,
    role: process.env.DEFAULT_ADMIN_ROLE,
  });
    SwaggerModule.setup('api', app, document, {
        swaggerOptions: {
            requestInterceptor: (request) => {
                request.credentials = 'include';
                return request;
            },
        },
    });
  await app.listen(3000);
}
bootstrap();
