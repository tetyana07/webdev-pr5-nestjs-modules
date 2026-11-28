import { BadRequestException, Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { SlugService } from '../shared/slug/slug.service';
import { GadgetEntity } from './gadget.entity';
import { CreateGadgetDto } from './dto/create-gadget.dto';

@Injectable()
export class GadgetsService implements OnModuleInit {
  private readonly logger = new Logger(GadgetsService.name);
  private readonly gadgets: GadgetEntity[] = [];
  private seq = 0;

  constructor(private readonly slugService: SlugService) {}

  onModuleInit(): void {
    this.create({ title: 'Ноутбук Pro 16', price: 45000 });
    this.create({ title: 'Смартфон X 128GB', price: 18500 });
    this.logger.log('Ініціалізація модуля завершена. Завантажено початкові тестові дані.');
  }

  create(dto: CreateGadgetDto): GadgetEntity {
    if (!dto?.title || typeof dto.title !== 'string' || !dto.title.trim()) {
      throw new BadRequestException('Поле title є обов\'язковим');
    }
    if (typeof dto.price !== 'number' || !(dto.price > 0)) {
      throw new BadRequestException('Поле price має бути числом більше 0');
    }
    const gadget: GadgetEntity = {
      id: `gadget-${++this.seq}`,
      title: dto.title.trim(),
      price: dto.price,
      slug: this.slugService.generateSlug(dto.title),
    };
    this.gadgets.push(gadget);
    return gadget;
  }

  findAll(): GadgetEntity[] {
    return this.gadgets;
  }

  findOne(id: string): GadgetEntity {
    const gadget = this.gadgets.find((g) => g.id === id);
    if (!gadget) throw new NotFoundException(`Товар ${id} не знайдено`);
    return gadget;
  }
}