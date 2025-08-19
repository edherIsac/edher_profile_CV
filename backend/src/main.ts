import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // Configurar CORS
  app.enableCors({
    origin: true,
    credentials: true,
  });
  
  // Servir archivos estáticos de Angular
  app.useStaticAssets(join(__dirname, 'public'), {
    index: false,
  });
  
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Backend NestJS ejecutándose en puerto ${port}`);
  console.log(`📱 Frontend Angular servido desde /public`);
  console.log(`🌐 SPA fallback habilitado a través del controlador`);
}
bootstrap();
