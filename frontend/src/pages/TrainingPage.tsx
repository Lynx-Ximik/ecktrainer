import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { categoriesService, ecgFilmsService, pathologiesService } from '../api/services';

const TrainingPage = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [currentFilm, setCurrentFilm] = useState<any>(null);
  const [selectedPathologies, setSelectedPathologies] = useState<string[]>([]);

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await categoriesService.getAll();
      return response.data;
    },
  });

  const { data: pathologies } = useQuery({
    queryKey: ['pathologies'],
    queryFn: async () => {
      const response = await pathologiesService.getAll();
      return response.data;
    },
  });

  const handleGetRandomFilm = async () => {
    try {
      const response = await ecgFilmsService.getRandom(
        selectedCategoryId || undefined,
      );
      setCurrentFilm(response.data);
      setSelectedPathologies([]);
    } catch (error) {
      console.error('Error fetching random film:', error);
      alert('Не удалось загрузить плёнку. Возможно, нет доступных плёнок в этой категории.');
    }
  };

  const togglePathology = (pathologyId: string) => {
    if (selectedPathologies.includes(pathologyId)) {
      setSelectedPathologies(selectedPathologies.filter((id) => id !== pathologyId));
    } else {
      setSelectedPathologies([...selectedPathologies, pathologyId]);
    }
  };

  const handleSubmit = async () => {
    if (!currentFilm) return;

    // TODO: Implement attempt submission
    alert('Функция проверки ответов будет реализована позже');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Режим тренировки</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Выберите категорию</h2>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Категория (или оставьте пустым для случайной плёнки)
            </label>
            <select
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Все категории</option>
              {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleGetRandomFilm}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold"
          >
            Получить случайную плёнку
          </button>
        </div>
      </div>

      {currentFilm && (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">{currentFilm.title}</h2>
            {currentFilm.description && (
              <p className="text-gray-600 mb-4">{currentFilm.description}</p>
            )}
            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {currentFilm.difficulty}
              </span>
              <span className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium ml-2">
                {currentFilm.category.name}
              </span>
            </div>
            <img
              src={`http://localhost:3000${currentFilm.imagePath}`}
              alt={currentFilm.title}
              className="w-full border border-gray-300 rounded-md"
            />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Выберите патологии</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {pathologies?.map((pathology) => (
                <label
                  key={pathology.id}
                  className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedPathologies.includes(pathology.id)}
                    onChange={() => togglePathology(pathology.id)}
                    className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm font-medium">{pathology.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={selectedPathologies.length === 0}
              className="bg-green-600 text-white px-8 py-3 rounded-md hover:bg-green-700 transition-colors font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Проверить ответы
            </button>
          </div>
        </>
      )}

      {!currentFilm && (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <p className="text-gray-500 text-lg">
            Выберите категорию и нажмите "Получить случайную плёнку" для начала тренировки
          </p>
        </div>
      )}
    </div>
  );
};

export default TrainingPage;
