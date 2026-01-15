import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-8">
        Добро пожаловать в ECG Trainer
      </h1>

      <p className="text-lg text-gray-700 text-center mb-12">
        Интерактивный тренажер для обучения и тренировки навыков диагностики ЭКГ
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h2 className="text-2xl font-bold mb-4 text-blue-600">
            Режим тренировки
          </h2>
          <p className="text-gray-600 mb-6">
            Выберите ЭКГ плёнку случайно или по категориям, отметьте патологии
            и получите мгновенную обратную связь о правильности ответов.
          </p>
          <Link
            to="/training"
            className="block w-full bg-blue-600 text-white text-center py-3 rounded-md hover:bg-blue-700 transition-colors font-semibold"
          >
            Начать тренировку
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <h2 className="text-2xl font-bold mb-4 text-green-600">
            Режим обучения
          </h2>
          <p className="text-gray-600 mb-6">
            Просматривайте плёнки с подробными комментариями и объяснениями,
            изучайте видеолекции и обучающие материалы.
          </p>
          <button
            disabled
            className="block w-full bg-gray-300 text-gray-500 text-center py-3 rounded-md cursor-not-allowed font-semibold"
          >
            Скоро будет доступно
          </button>
        </div>
      </div>

      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Возможности платформы:</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Интерактивная разметка патологий на изображениях ЭКГ</span>
          </li>
          <li className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Система оценки с детальной обратной связью</span>
          </li>
          <li className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Разделение по категориям и уровням сложности</span>
          </li>
          <li className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Статистика и отслеживание прогресса</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
