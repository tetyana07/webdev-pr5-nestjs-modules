import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { GadgetsModule } from '../gadgets/gadgets.module';
import { SharedModule } from '../shared/shared.module';

@Module({
  imports: [GadgetsModule, SharedModule],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}