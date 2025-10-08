# Getting Started - Apartment Discount Aggregator

## 🚀 Быстрый старт

### Предварительные требования
- Node.js 18+ 
- Docker & Docker Compose
- Git

### Установка и запуск

1. **Клонирование репозитория**
   ```bash
   git clone <repository-url>
   cd apartment-aggregator
   ```

2. **Установка зависимостей**
   ```bash
   npm run install:all
   ```

3. **Настройка переменных окружения**
   ```bash
   # Backend
   cd backend
   cp .env.example .env
   # Отредактируйте .env файл при необходимости
   
   # Frontend
   cd ../frontend
   # Создайте .env.local если нужно
   ```

4. **Запуск с Docker Compose**
   ```bash
   # Из корневой папки проекта
   docker-compose up -d
   ```

5. **Инициализация базы данных**
   ```bash
   # Подключитесь к контейнеру backend
   docker exec -it apartment-aggregator-backend bash
   
   # Запустите миграции
   npx prisma migrate dev
   
   # Заполните тестовыми данными
   npx prisma db seed
   ```

6. **Доступ к приложению**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - API Documentation: http://localhost:3001/api/docs
   - Database: localhost:5432

## 🛠️ Разработка

### Запуск в режиме разработки

```bash
# Запуск всех сервисов
npm run dev

# Или по отдельности
npm run dev:frontend  # Frontend на порту 3000
npm run dev:backend   # Backend на порту 3001
```

### Полезные команды

```bash
# База данных
npm run db:migrate    # Применить миграции
npm run db:seed       # Заполнить тестовыми данными
npm run db:reset      # Сбросить базу данных
npm run db:studio     # Открыть Prisma Studio

# Линтинг и форматирование
npm run lint          # Проверить код
npm run lint:fix      # Автоисправление
npm run format        # Форматировать код

# Тестирование
npm run test          # Запустить тесты
npm run test:cov      # Покрытие тестами
```

## 📁 Структура проекта

```
apartment-aggregator/
├── frontend/                 # Next.js приложение
│   ├── src/
│   │   ├── app/             # App Router страницы
│   │   ├── components/      # React компоненты
│   │   ├── lib/            # API клиент и утилиты
│   │   ├── types/          # TypeScript типы
│   │   └── utils/          # Вспомогательные функции
│   └── package.json
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── modules/        # Модули приложения
│   │   ├── common/         # Общие сервисы
│   │   └── config/         # Конфигурация
│   ├── prisma/             # Схема базы данных
│   └── package.json
├── database/               # SQL скрипты и миграции
├── docker/                 # Docker конфигурации
├── memory-bank/           # Документация проекта
└── docker-compose.yml     # Docker Compose конфигурация
```

## 🎨 Дизайн система

Проект использует созданную дизайн-систему с Tailwind CSS:

- **Цвета**: Основной синий (#2563eb), успех (#10b981), предупреждение (#f59e0b), ошибка (#ef4444)
- **Типографика**: Inter для основного текста, JetBrains Mono для кода
- **Компоненты**: Кнопки, карточки, инпуты, бейджи с единым стилем
- **Адаптивность**: Mobile-first подход с breakpoints

## 🔧 API Endpoints

### Квартиры
- `GET /api/apartments` - Список квартир с фильтрацией
- `GET /api/apartments/:id` - Детали квартиры
- `GET /api/apartments/stats/overview` - Статистика

### Застройщики
- `GET /api/developers` - Список застройщиков
- `GET /api/developers/:id` - Детали застройщика

### Округа
- `GET /api/districts` - Список округов
- `GET /api/districts/:id` - Детали округа

## 🐛 Решение проблем

### Проблемы с Docker
```bash
# Пересоздать контейнеры
docker-compose down
docker-compose up -d --build

# Очистить все данные
docker-compose down -v
docker system prune -a
```

### Проблемы с базой данных
```bash
# Сбросить базу данных
npm run db:reset

# Проверить подключение
docker exec -it apartment-aggregator-db psql -U postgres -d apartment_aggregator
```

### Проблемы с зависимостями
```bash
# Очистить node_modules
npm run clean
npm run install:all
```

## 📚 Дополнительная документация

- [API Documentation](http://localhost:3001/api/docs) - Swagger UI
- [Style Guide](../memory-bank/style-guide.md) - Дизайн система
- [Project Brief](../memory-bank/projectbrief.md) - Описание проекта
- [Creative Phase](../memory-bank/creative/) - Дизайн решения

## 🤝 Участие в разработке

1. Создайте feature branch
2. Внесите изменения
3. Запустите тесты: `npm run test`
4. Проверьте линтинг: `npm run lint`
5. Создайте Pull Request

## 📞 Поддержка

При возникновении проблем:
1. Проверьте логи: `docker-compose logs`
2. Убедитесь, что все сервисы запущены
3. Проверьте переменные окружения
4. Создайте issue в репозитории
