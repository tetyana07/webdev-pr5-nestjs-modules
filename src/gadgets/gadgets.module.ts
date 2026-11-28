import { Module } from '@nestjs/common';
import { GadgetsController } from './gadgets.controller';
import { GadgetsService } from './gadgets.service';
import { SharedModule } from '../shared/shared.module';

@Module({
  imports: [SharedModule],
  controllers: [GadgetsController],
  providers: [GadgetsService],
  exports: [GadgetsService],
})
export class GadgetsModule {}