import { Module } from '@nestjs/common';
import { SharedModule } from './shared/shared.module';
import { GadgetsModule } from './gadgets/gadgets.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [GadgetsModule, OrdersModule, SharedModule],
})
export class AppModule {}