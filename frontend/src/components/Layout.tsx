import { Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white shadow-md">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold">
              ECG Trainer
            </Link>
            <div className="flex space-x-6">
              <Link
                to="/"
                className="hover:text-blue-200 transition-colors"
              >
                Главная
              </Link>
              <Link
                to="/training"
                className="hover:text-blue-200 transition-colors"
              >
                Тренировка
              </Link>
              <Link
                to="/admin"
                className="hover:text-blue-200 transition-colors"
              >
                Админка
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 ECG Trainer. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
