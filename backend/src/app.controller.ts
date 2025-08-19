import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';
import { join } from 'path';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('api/health')
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'edher-profile-cv-backend',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    };
  }

  // Ruta catch-all para SPA
  @Get('*')
  serveSPA(@Res() res: Response) {
    res.sendFile(join(__dirname, 'public', 'index.html'));
  }
}
