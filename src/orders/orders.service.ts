import { BadRequestException, Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { GadgetsService } from '../gadgets/gadgets.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { FEE_CALCULATOR } from '../shared/config/fee-calculator.provider';
import type { FeeCalculator } from '../shared/config/fee-calculator.provider';
import { STORE_CONFIG } from '../shared/config/app-config.provider';
import type { StoreConfig } from '../shared/config/app-config.provider';
import { RequestIdService } from '../shared/scope/request-id.service';

export interface Order {
  orderId: string;
  productTitle: string;
  productSlug: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  taxAmount: number;
  total: number;
  currency: string;
  customerEmail?: string;
  status: 'confirmed';
  createdAt: string;
}

@Injectable()
export class OrdersService implements OnModuleInit {
  private readonly logger = new Logger(OrdersService.name);
  private readonly orders: Order[] = [];

  constructor(
    private readonly gadgetsService: GadgetsService,
    @Inject(FEE_CALCULATOR) private readonly feeCalculator: FeeCalculator,
    @Inject(STORE_CONFIG) private readonly config: StoreConfig,
    private readonly requestId: RequestIdService,
  ) {}

  onModuleInit(): void {
    this.logger.log('Сервіс замовлень успішно підключено до білінгу та каталогу.');
  }

  createOrder(dto: CreateOrderDto): Order {
    const quantity = Number(dto?.quantity);
    if (!dto?.productId || !Number.isInteger(quantity) || quantity < 1) {
      throw new BadRequestException('Потрібні productId та quantity (ціле число ≥ 1)');
    }
    
    const product = this.gadgetsService.findOne(dto.productId);
    const subtotal = product.price * quantity;
    const taxAmount = this.feeCalculator.calculateTax(subtotal);
    const order: Order = {
      orderId: `ord-${Date.now()}-${this.orders.length + 1}`,
      productTitle: product.title,
      productSlug: product.slug,
      unitPrice: product.price,
      quantity,
      subtotal,
      taxAmount,
      total: subtotal + taxAmount,
      currency: this.config.defaultCurrency,
      customerEmail: dto.customerEmail,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    this.orders.push(order);
    return order;
  }

  findAll(): Order[] {
    return this.orders;
  }
}