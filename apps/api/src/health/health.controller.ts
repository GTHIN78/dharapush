import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      success: true,
      status: 'ok',
      service: 'dharapush-api',
      version: '0.1.0',
    };
  }
}
