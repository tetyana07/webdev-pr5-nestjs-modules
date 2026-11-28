import { Provider } from '@nestjs/common';

export const STORE_CONFIG = 'STORE_CONFIG';

export interface StoreConfig {
  storeName: string;
  defaultCurrency: string;
  taxPercent: number;
}

export const AppConfigProvider: Provider = {
  provide: STORE_CONFIG,
  useValue: {
    storeName: 'Gadget Store',
    defaultCurrency: 'UAH',
    taxPercent: 20,
  } satisfies StoreConfig,
};