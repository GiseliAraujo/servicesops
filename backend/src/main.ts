import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend integration
  app.enableCors();
  
  // Start on port 4000 (avoiding Next.js port 3000 conflict)
  await app.listen(4000);
}
bootstrap();
