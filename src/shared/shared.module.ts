import { Module } from '@nestjs/common';
import { SlugService } from './slug/slug.service';
import { AppConfigProvider } from './config/app-config.provider';
import { FeeCalculatorProvider } from './config/fee-calculator.provider';
import { RequestContextService, RequestIdService } from './scope/request-id.service';
import { ScopeDemoController } from './scope/scope-demo.controller';

@Module({
  controllers: [ScopeDemoController],
  providers: [
    SlugService,
    AppConfigProvider,
    FeeCalculatorProvider,
    RequestIdService,
    RequestContextService,
  ],
  exports: [SlugService, AppConfigProvider, FeeCalculatorProvider, RequestIdService],
})
export class SharedModule {}