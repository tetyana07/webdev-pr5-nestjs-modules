# webdev-pr5-nestjs-modules

Практична робота №5 — «Модульна архітектура та ін'єкція залежностей у NestJS».

Варіант 1 — Електроніка та гаджети.

Виконала: Бецанич Тетяна.

## Мета роботи

- Опанувати модульну архітектуру NestJS: feature-модулі та спільний модуль (`SharedModule`).
- Засвоїти ін'єкцію залежностей: експорт та імпорт провайдерів між модулями через `@Module({ imports, exports })`.
- Створювати кастомні провайдери (`useValue`, `useFactory`), токени ін'єкції та використовувати декоратор `@Inject()`.
- Опанувати хук життєвого циклу `OnModuleInit` та області видимості провайдерів (`Scope.TRANSIENT`, `Scope.REQUEST`).

## Структура проєкту

```
src/
├── gadgets/
│   ├── dto/
│   │   └── create-gadget.dto.ts
│   ├── gadget.entity.ts
│   ├── gadgets.controller.ts
│   ├── gadgets.module.ts
│   └── gadgets.service.ts
├── orders/
│   ├── dto/
│   │   └── create-order.dto.ts
│   ├── orders.controller.ts
│   ├── orders.module.ts
│   └── orders.service.ts
├── shared/
│   ├── config/
│   │   ├── app-config.provider.ts
│   │   └── fee-calculator.provider.ts
│   ├── scope/
│   │   ├── request-id.service.ts
│   │   └── scope-demo.controller.ts
│   ├── slug/
│   │   └── slug.service.ts
│   └── shared.module.ts
├── app.module.ts
└── main.ts
```

## Що реалізовано

- `GadgetsModule`: feature-модуль каталогу гаджетів (`GadgetEntity`, `GadgetsService`, `GadgetsController`).
- `SharedModule`: спільний модуль зі `SlugService`, який генерує slug із назви товару.
- `OrdersModule`: модуль замовлень, що використовує `GadgetsService` через імпорт `GadgetsModule`.
- Кастомні провайдери: `STORE_CONFIG` (`useValue`) та `FEE_CALCULATOR` (`useFactory` з `inject`).
- Хук `OnModuleInit`: початкове наповнення каталогу в `GadgetsService` та повідомлення в `OrdersService`.
- Області видимості: `RequestIdService` (`Scope.TRANSIENT`) та `RequestContextService` (`Scope.REQUEST`).

## Вимоги

- Node.js 18+ (LTS)
- NPM

## Запуск

```
npm install
npm run start:dev
```

Сервер запускається на `http://localhost:3000`. Запити для перевірки знаходяться у файлі `requests.http`.

## Результат

### Запуск застосунку

![Запуск застосунку](screenshots/01-start.png)

### GET /gadgets

![GET /gadgets](screenshots/02-get-gadgets.png)

### POST /gadgets

![POST /gadgets](screenshots/03-post-gadgets.png)

### POST /orders

![POST /orders](screenshots/04-post-orders.png)

### POST /orders з неіснуючим товаром

![POST /orders 404](screenshots/05-post-orders-404.png)

### GET /orders

![GET /orders](screenshots/06-get-orders.png)

### GET /scope-demo

Два послідовні виклики повертають різні `requestId`.

![GET /scope-demo, перший виклик](screenshots/07-scope-demo-1.png)

![GET /scope-demo, другий виклик](screenshots/08-scope-demo-2.png)
