# ECG Trainer - Тренажер по решению ЭКГ

Веб-сервис для обучения и тренировки медицинских специалистов в диагностике ЭКГ (электрокардиограмм).

## Описание проекта

ECG Trainer - это интерактивная платформа, которая позволяет:
- **Пользователям**: выбирать ЭКГ плёнки случайно или по категориям, отмечать патологии и получать мгновенную обратную связь
- **Администраторам**: добавлять новые плёнки, категории и размечать правильные ответы
- **Обучающиеся**: получать доступ к материалам с комментариями, видеолекциям и статьям

## Технологический стек

### Frontend
- React 18+ с TypeScript
- Vite для сборки
- TanStack Query для управления состоянием и кэширования
- React Router для навигации
- Tailwind CSS для стилизации
- Canvas/Fabric.js для интерактивной разметки изображений

### Backend
- NestJS (Node.js + TypeScript)
- TypeORM для работы с БД
- PostgreSQL в качестве основной БД
- Multer для загрузки файлов
- JWT для аутентификации
- Class Validator для валидации

### DevOps
- Docker и Docker Compose для контейнеризации
- PostgreSQL в Docker
- Локальное хранилище для изображений

## Структура проекта

```
ecktrainer/
├── backend/                 # NestJS backend приложение
│   ├── src/
│   │   ├── modules/        # Модули приложения
│   │   ├── entities/       # TypeORM сущности
│   │   ├── dto/            # Data Transfer Objects
│   │   └── common/         # Общие утилиты и декораторы
│   ├── uploads/            # Хранилище загруженных изображений
│   └── test/               # Тесты
├── frontend/               # React frontend приложение
│   ├── src/
│   │   ├── components/     # React компоненты
│   │   ├── pages/          # Страницы приложения
│   │   ├── hooks/          # Кастомные React hooks
│   │   ├── api/            # API клиент
│   │   └── types/          # TypeScript типы
│   └── public/             # Статические файлы
├── docker-compose.yml      # Docker Compose конфигурация
└── README.md               # Этот файл
```

## Основные возможности

### Для пользователей
1. **Режим тренировки**
   - Выбор случайной плёнки или по категориям
   - Интерактивная разметка патологий на изображении
   - Проверка правильности ответов
   - Детальная обратная связь с объяснениями

2. **Режим обучения**
   - Плёнки с готовой разметкой и комментариями
   - Видеолекции по кардиологии
   - Обучающие статьи и материалы

### Для администраторов
1. **Управление контентом**
   - Добавление/редактирование категорий
   - Загрузка плёнок ЭКГ
   - Разметка патологий на плёнках
   - Добавление описаний и комментариев

2. **Управление пользователями**
   - Просмотр статистики пользователей
   - Управление правами доступа

## Установка и запуск

### Требования
- Node.js 18+
- npm или yarn
- Docker и Docker Compose
- PostgreSQL 14+ (через Docker)

### Быстрый старт

1. Клонируйте репозиторий:
```bash
git clone <repository-url>
cd ecktrainer
```

2. Запустите PostgreSQL через Docker Compose:
```bash
docker-compose up -d
```

3. Установите зависимости и запустите backend:
```bash
cd backend
npm install
npm run start:dev
```

4. Установите зависимости и запустите frontend:
```bash
cd frontend
npm install
npm run dev
```

5. Откройте браузер:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## API Endpoints

### Категории
- `GET /api/categories` - Получить все категории
- `POST /api/categories` - Создать категорию
- `PUT /api/categories/:id` - Обновить категорию
- `DELETE /api/categories/:id` - Удалить категорию

### Плёнки ЭКГ
- `GET /api/ecg-films` - Получить список плёнок
- `GET /api/ecg-films/random` - Получить случайную плёнку
- `GET /api/ecg-films/:id` - Получить плёнку по ID
- `POST /api/ecg-films` - Создать новую плёнку
- `PUT /api/ecg-films/:id` - Обновить плёнку
- `DELETE /api/ecg-films/:id` - Удалить плёнку

### Патологии
- `GET /api/pathologies` - Получить список патологий
- `POST /api/pathologies` - Создать патологию

### Проверка ответов
- `POST /api/attempts` - Отправить попытку решения
- `GET /api/attempts/:id` - Получить результаты попытки

## База данных

### Основные таблицы

#### categories
- id, name, description, created_at, updated_at

#### ecg_films
- id, title, description, image_path, category_id, difficulty, created_at, updated_at

#### pathologies
- id, name, description, code

#### film_pathologies (связь многие-ко-многим)
- id, film_id, pathology_id, coordinates (JSON)

#### users
- id, email, password_hash, role, created_at

#### attempts
- id, user_id, film_id, selected_pathologies, score, created_at

## Разработка

### Backend
```bash
cd backend
npm run start:dev    # Режим разработки с hot-reload
npm run build        # Сборка production
npm run test         # Запуск тестов
```

### Frontend
```bash
cd frontend
npm run dev          # Режим разработки
npm run build        # Сборка production
npm run preview      # Preview production сборки
```

## Лицензия

MIT

## Контакты

Для вопросов и предложений создавайте Issues в репозитории.
