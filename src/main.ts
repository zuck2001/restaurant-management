import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  console.log('MONGO_URI from process.env:', process.env.MONGO_URI);
  const app = await NestFactory.create(AppModule);

  // Enable validation globally
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Pleny Restaurant API')
    .setDescription('Restaurant management and recommendations API')
    .setVersion('1.0')
    .addTag('restaurants')
    .addTag('users')
    .addTag('follow')
    .addTag('recommendations')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT || 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
  console.log(`Swagger UI available at: ${await app.getUrl()}/api-docs`);
}
void bootstrap();
