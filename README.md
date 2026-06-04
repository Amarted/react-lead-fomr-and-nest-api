## Описание

Бэкенд API + React-клиент для модуля lead-capture. Создание и просмотр заявок лидов.

**Бэкенд:** Node.js, [NestJs](https://nestjs.com), SQLite (MikroORM), [Fastify](https://fastify.dev).
**Клиент:** React 18, TypeScript, Vite, React Router.

## Требования

- Node.js v20+
- Менеджер пакетов yarn или npm

## Быстрый старт

### 1. Бэкенд

```bash
# Установка зависимостей
$ yarn
# или npm install

# Запуск (порт 3000)
$ yarn start
```

### 2. Клиент (отдельный терминал)

```bash
# Установка зависимостей
$ cd client
$ yarn install

# Запуск (порт 5173)
$ yarn dev
```

Откройте в браузере: [http://localhost:5173](http://localhost:5173)

### Переменные окружения бэкенда (опционально)

| Переменная | Значение по умолчанию | Описание |
|---|---|---|
| `PORT` | `3000` | Порт, на котором запускается сервер |
| `DB_NAME` | `:memory:` | Путь к файлу SQLite (например `leads.db` для сохранения между перезапусками) |
| `NODE_ENV` | — | `production` отключает debug-логи SQL-запросов |

## Страницы клиента

| Маршрут | Описание |
|---|---|
| `/` | Форма заявки (имя, контакт, компания, комментарий, согласие) |
| `/admin` | Админка — таблица со всеми заявками |

## API Endpoint'ы

### 1. Создание заявки (лида)

**`POST /lead/create`**

Пример тела запроса:

```json
{
  "name": "Иван Петров",
  "contact": "ivan@example.com",
  "company": "ООО Пример",
  "comment": "Хочу узнать цену",
  "agree": true
}
```

**Успешный ответ (201):**

```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Иван Петров",
    "contact": "ivan@example.com",
    "company": "ООО Пример",
    "comment": "Хочу узнать цену",
    "agree": true
  }
}
```

**Ответ с ошибками валидации (200):**

```json
{
  "success": false,
  "errors": [
    {
      "type": "VALIDATION_ERROR",
      "field": "name",
      "message": "Имя обязательно для заполнения"
    },
    {
      "type": "VALIDATION_ERROR",
      "field": "agree",
      "message": "Необходимо согласие на обработку персональных данных"
    }
  ]
}
```

**Поля для отправки:**

| Поле | Тип | Обязательное | Описание |
|---|---|---|---|
| `name` | string | да | Имя (2–100 символов) |
| `contact` | string | да | Email или телефон (7–20 символов для телефона) |
| `company` | string | да | Название компании (2–200 символов) |
| `comment` | string | нет | Комментарий (до 2000 символов) |
| `agree` | boolean | да | Согласие на обработку персональных данных |

### 2. Просмотр заявок (админский endpoint)

**`GET /lead/list`**

Пример ответа:

```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Иван Петров",
      "contact": "ivan@example.com",
      "company": "ООО Пример",
      "comment": "Хочу узнать цену",
      "agree": true
    }
  ]
}
```

## Проверка работоспособности

### Через браузер (клиент)

1. Запустите бэкенд (`yarn start`) и клиент (`cd client && npm run dev`)
2. Откройте [http://localhost:5173](http://localhost:5173)
3. Заполните форму и отправьте заявку
4. Перейдите на `/admin` — увидите созданную заявку

### Через curl

```bash
# Создать заявку
curl -X POST http://localhost:3000/lead/create \
  -H "Content-Type: application/json" \
  -d '{"name":"Иван Петров","contact":"ivan@example.com","company":"ООО Пример","comment":"Хочу узнать цену","agree":true}'

# Получить список заявок
curl http://localhost:3000/lead/list
```

### Через Postman / Insomnia

Импортируйте endpoint'ы:

- `POST http://localhost:3000/lead/create` — тело запроса в формате JSON
- `GET http://localhost:3000/lead/list` — без тела

## Структура проекта

```
├── src/                    # Бэкенд (NestJS)
│   ├── Config/             # Конфигурация приложения (БД)
│   ├── Core/               # Общие файлы (API response, ошибки, фильтры)
│   │   ├── ApiResponse.ts
│   │   ├── Errors/
│   │   │   ├── ApplicationError.ts
│   │   │   └── ValidationError.ts
│   │   └── ExceptionFilters/
│   │       └── GlobalExceptionFilter.ts
│   ├── LeadCapturing/      # Модуль захвата лидов (основная логика)
│   │   ├── Controllers/
│   │   │   └── LeadController.ts
│   │   ├── Dto/
│   │   │   └── LeadDto.ts
│   │   ├── Infrastructure/
│   │   │   ├── Entities/
│   │   │   │   └── DbLead.ts
│   │   │   └── Repositories/
│   │   │       └── LeadRepository.ts
│   │   ├── Services/
│   │   │   ├── LeadService.ts
│   │   │   └── LeadValidationService.ts
│   │   └── LeadCapturingModule.ts
│   ├── AppModule.ts        # Главный модуль приложения
│   └── main.ts             # Точка входа
├── client/                 # Клиент (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── LeadForm.tsx    # Форма заявки
│   │   │   └── LeadList.tsx    # Админка — список заявок
│   │   ├── App.tsx             # Роутинг и навигация
│   │   ├── api.ts              # API-слой (fetch)
│   │   ├── main.tsx            # Точка входа
│   │   ├── styles.css          # Стили
│   │   └── types.ts            # TypeScript-типы
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── test/                   # E2e-тесты бэкенда
└── plans/                  # Документация по архитектуре
```

## Допущения (Assumptions)

- Форма заявки реализована как отдельное React-приложение, которое общается с бэкендом через REST API.
- База данных SQLite по умолчанию работает **в памяти** (`:memory:`). Для сохранения данных между перезапусками сервера нужно указать переменную окружения `DB_NAME=leads.db`.
- Валидация выполняется как на клиенте (мгновенная обратная связь), так и на сервере (основная защита).
- Авторизация и аутентификация **не реализованы** (см. раздел ниже).

## Защита админского endpoint'а в production

Для защиты `GET /lead/list` в production можно использовать следующие подходы (от наиболее рекомендуемого):

1. **Bearer-токен** — добавить проверку `Authorization: Bearer <token>`. Можно использовать passport, в nest есть готовая интеграция под это.
2. **IP-белый список** — разрешить доступ к `/lead/list` только с определённых IP-адресов (например, внутренней сети офиса).

Пример реализации с Bearer-токеном:

```typescript
// Используем guard, для проверки доступа к эндпоинту
@Get('list')
@UseGuards(AdminGuard) // проверяет заголовок Authorization
public async list(): Promise<ApiResponse<LeadDto[]>> { ... }
```

## Запуск тестов

```bash
# Unit-тесты бэкенда
$ yarn test

# E2e-тесты бэкенда
$ yarn test:e2e
```

## Лицензия

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
