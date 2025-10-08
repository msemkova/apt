# Apartment Discount Aggregator

Агрегатор скидок на квартиры в новостройках Москвы - веб-платформа для автоматического сбора и систематизации информации о специальных предложениях на квартиры от застройщиков.

## 🏗️ Архитектура проекта

```
apartment-aggregator/
├── frontend/          # Next.js приложение
├── backend/           # NestJS API
├── database/          # PostgreSQL схемы и миграции
├── docker/            # Docker конфигурации
└── memory-bank/       # Документация проекта
```

## 🚀 Технологический стек

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context + useReducer
- **UI Components:** Custom components based on design system

### Backend
- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Caching:** Redis
- **Validation:** class-validator, class-transformer

### Infrastructure
- **Containerization:** Docker + Docker Compose
- **Database:** PostgreSQL 15
- **Cache:** Redis 7
- **Reverse Proxy:** Nginx

## 📋 Функциональность

### Пользовательский интерфейс
- ✅ Поиск и фильтрация квартир
- ✅ Просмотр детальной информации
- ✅ Управление избранными объектами
- ✅ Подписка на уведомления
- ✅ Выделение новых предложений

### Административная панель
- ✅ Управление источниками данных
- ✅ Настройка расписания парсинга
- ✅ Мониторинг системы
- ✅ Статистика и аналитика
- ✅ Управление пользователями

### Система парсинга
- ✅ Автоматический сбор данных
- ✅ Определение уникальности объектов
- ✅ Нормализация и валидация данных
- ✅ Обработка ошибок и повторные попытки

## 🛠️ Разработка

### Требования
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15
- Redis 7

### Установка
```bash
# Клонирование репозитория
git clone <repository-url>
cd apartment-aggregator

# Установка зависимостей
npm install

# Запуск в режиме разработки
docker-compose up -d
npm run dev
```

### Доступные команды
```bash
# Разработка
npm run dev          # Запуск в режиме разработки
npm run build        # Сборка для продакшена
npm run start        # Запуск продакшен сборки

# База данных
npm run db:migrate   # Применение миграций
npm run db:seed      # Заполнение тестовыми данными
npm run db:reset     # Сброс базы данных

# Тестирование
npm run test         # Запуск тестов
npm run test:e2e     # E2E тесты
npm run test:cov     # Покрытие тестами

# Линтинг
npm run lint         # Проверка кода
npm run lint:fix     # Автоисправление
```

## 📊 Производительность

- **Время загрузки страницы:** < 3 секунд
- **Применение фильтров:** < 1 секунды
- **Парсинг всех источников:** < 2 часов
- **Поддержка пользователей:** 1000+ одновременных
- **Объектов в базе:** 100,000+

## 🔒 Безопасность

- HTTPS для всех соединений
- Защита от SQL-инъекций и XSS
- Rate limiting для API
- Валидация всех входных данных
- Резервное копирование данных

## 📈 Мониторинг

- Логирование всех операций
- Мониторинг производительности
- Алерты при ошибках
- Статистика использования

## 🤝 Участие в разработке

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/amazing-feature`)
3. Commit изменения (`git commit -m 'Add amazing feature'`)
4. Push в branch (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект лицензирован под MIT License - см. файл [LICENSE](LICENSE) для деталей.

## 📞 Контакты

- **Проект:** Apartment Discount Aggregator
- **Версия:** 1.0.0
- **Статус:** В разработке (Phase 1 - MVP Foundation)
