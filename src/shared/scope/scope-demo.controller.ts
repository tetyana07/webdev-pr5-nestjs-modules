import { Controller, Get } from '@nestjs/common';
import { RequestContextService } from './request-id.service';

@Controller('scope-demo')
export class ScopeDemoController {
  constructor(private readonly ctx: RequestContextService) {}

  @Get()
  demo() {
    return { scope: 'REQUEST', requestId: this.ctx.requestId };
  }
}