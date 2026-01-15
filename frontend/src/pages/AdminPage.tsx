import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoriesService, pathologiesService } from '../api/services';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<'categories' | 'pathologies'>('categories');
  const queryClient = useQueryClient();

  // Categories
  const [categoryName, setCategoryName] = useState('');
  const [categoryDescription, setCategoryDescription] = useState('');

  // Pathologies
  const [pathologyName, setPathologyName] = useState('');
  const [pathologyDescription, setPathologyDescription] = useState('');
  const [pathologyCode, setPathologyCode] = useState('');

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

  const createCategoryMutation = useMutation({
    mutationFn: (data: { name: string; description?: string }) =>
      categoriesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      setCategoryName('');
      setCategoryDescription('');
      alert('Категория успешно создана!');
    },
    onError: (error: any) => {
      alert(`Ошибка: ${error.response?.data?.message || error.message}`);
    },
  });

  const createPathologyMutation = useMutation({
    mutationFn: (data: { name: string; description?: string; code?: string }) =>
      pathologiesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pathologies'] });
      setPathologyName('');
      setPathologyDescription('');
      setPathologyCode('');
      alert('Патология успешно создана!');
    },
    onError: (error: any) => {
      alert(`Ошибка: ${error.response?.data?.message || error.message}`);
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: (id: string) => categoriesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      alert('Категория удалена!');
    },
    onError: (error: any) => {
      alert(`Ошибка: ${error.response?.data?.message || error.message}`);
    },
  });

  const deletePathologyMutation = useMutation({
    mutationFn: (id: string) => pathologiesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pathologies'] });
      alert('Патология удалена!');
    },
    onError: (error: any) => {
      alert(`Ошибка: ${error.response?.data?.message || error.message}`);
    },
  });

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      alert('Введите название категории');
      return;
    }
    createCategoryMutation.mutate({
      name: categoryName,
      description: categoryDescription || undefined,
    });
  };

  const handleCreatePathology = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pathologyName.trim()) {
      alert('Введите название патологии');
      return;
    }
    createPathologyMutation.mutate({
      name: pathologyName,
      description: pathologyDescription || undefined,
      code: pathologyCode || undefined,
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Панель администратора</h1>

      <div className="mb-6">
        <div className="flex border-b border-gray-300">
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'categories'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Категории
          </button>
          <button
            onClick={() => setActiveTab('pathologies')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'pathologies'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Патологии
          </button>
        </div>
      </div>

      {activeTab === 'categories' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Добавить категорию</h2>
            <form onSubmit={handleCreateCategory}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название *
                </label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Описание
                </label>
                <textarea
                  value={categoryDescription}
                  onChange={(e) => setCategoryDescription(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                disabled={createCategoryMutation.isPending}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold disabled:bg-gray-300"
              >
                {createCategoryMutation.isPending ? 'Создание...' : 'Создать категорию'}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Список категорий</h2>
            <div className="space-y-2">
              {categories?.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-md"
                >
                  <div>
                    <p className="font-medium">{category.name}</p>
                    {category.description && (
                      <p className="text-sm text-gray-600">{category.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      if (confirm('Удалить эту категорию?')) {
                        deleteCategoryMutation.mutate(category.id);
                      }
                    }}
                    className="text-red-600 hover:text-red-800"
                  >
                    Удалить
                  </button>
                </div>
              ))}
              {categories?.length === 0 && (
                <p className="text-gray-500 text-center py-4">Категории отсутствуют</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pathologies' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Добавить патологию</h2>
            <form onSubmit={handleCreatePathology}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Название *
                </label>
                <input
                  type="text"
                  value={pathologyName}
                  onChange={(e) => setPathologyName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Код
                </label>
                <input
                  type="text"
                  value={pathologyCode}
                  onChange={(e) => setPathologyCode(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Описание
                </label>
                <textarea
                  value={pathologyDescription}
                  onChange={(e) => setPathologyDescription(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                disabled={createPathologyMutation.isPending}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold disabled:bg-gray-300"
              >
                {createPathologyMutation.isPending ? 'Создание...' : 'Создать патологию'}
              </button>
            </form>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Список патологий</h2>
            <div className="space-y-2">
              {pathologies?.map((pathology) => (
                <div
                  key={pathology.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-md"
                >
                  <div>
                    <p className="font-medium">
                      {pathology.name}
                      {pathology.code && (
                        <span className="text-sm text-gray-600 ml-2">({pathology.code})</span>
                      )}
                    </p>
                    {pathology.description && (
                      <p className="text-sm text-gray-600">{pathology.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      if (confirm('Удалить эту патологию?')) {
                        deletePathologyMutation.mutate(pathology.id);
                      }
                    }}
                    className="text-red-600 hover:text-red-800"
                  >
                    Удалить
                  </button>
                </div>
              ))}
              {pathologies?.length === 0 && (
                <p className="text-gray-500 text-center py-4">Патологии отсутствуют</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
