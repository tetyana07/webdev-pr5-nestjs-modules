import { Injectable, Logger, Scope } from '@nestjs/common';
import { randomUUID } from 'crypto';


@Injectable({ scope: Scope.TRANSIENT })
export class RequestIdService {
  readonly instanceId = randomUUID().slice(0, 8);
  private readonly logger = new Logger(RequestIdService.name);

  constructor() {
    this.logger.debug(`Створено екземпляр RequestIdService (TRANSIENT) #${this.instanceId}`);
  }
}


@Injectable({ scope: Scope.REQUEST })
export class RequestContextService {
  readonly requestId = randomUUID().slice(0, 8);
  private readonly logger = new Logger(RequestContextService.name);

  constructor() {
    this.logger.debug(`Створено екземпляр RequestContextService (REQUEST) #${this.requestId}`);
  }
}