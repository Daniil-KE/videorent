import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import HomePage from "./components/HomePage";
import CatalogPage from "./components/CatalogPage";
import AboutPage from "./components/AboutPage";
import AdminPanel from "./components/AdminPanel";
import MovieCard from "./components/MovieCard";
import UserProfile from "./components/UserProfile";

type Page = 'home' | 'catalog' | 'about' | 'admin' | 'profile' | 'movie';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const userProfile = useQuery(api.users.getCurrentUserProfile);

  const isAdmin = userProfile?.profile?.role === 'admin';
  const isModerator = userProfile?.profile?.role === 'moderator' || isAdmin;

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} onSelectMovie={setSelectedMovieId} />;
      case 'catalog':
        return <CatalogPage onNavigate={setCurrentPage} onSelectMovie={setSelectedMovieId} />;
      case 'about':
        return <AboutPage />;
      case 'admin':
        return isAdmin ? <AdminPanel onNavigate={setCurrentPage} /> : <div>Access Denied</div>;
      case 'profile':
        return <UserProfile />;
      case 'movie':
        return selectedMovieId ? (
          <MovieCard 
            movieId={selectedMovieId} 
            onBack={() => setCurrentPage('catalog')}
            canEdit={isModerator}
          />
        ) : <div>Movie not found</div>;
      default:
        return <HomePage onNavigate={setCurrentPage} onSelectMovie={setSelectedMovieId} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow-lg">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <h1 
                className="text-2xl font-bold text-red-500 cursor-pointer hover:text-red-400 transition-colors"
                onClick={() => setCurrentPage('home')}
              >
                VideoRent Pro
              </h1>
              <Authenticated>
                <div className="flex space-x-6">
                  <button
                    onClick={() => setCurrentPage('home')}
                    className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                  >
                    Главная
                  </button>
                  <button
                    onClick={() => setCurrentPage('catalog')}
                    className={`nav-link ${currentPage === 'catalog' ? 'active' : ''}`}
                  >
                    Каталог
                  </button>
                  <button
                    onClick={() => setCurrentPage('about')}
                    className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                  >
                    О нас
                  </button>
                  {isAdmin && (
                    <button
                      onClick={() => setCurrentPage('admin')}
                      className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
                    >
                      Админ панель
                    </button>
                  )}
                </div>
              </Authenticated>
            </div>
            
            <div className="flex items-center space-x-4">
              <Authenticated>
                <button
                  onClick={() => setCurrentPage('profile')}
                  className="nav-link"
                >
                  Профиль
                </button>
                <SignOutButton />
              </Authenticated>
            </div>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Unauthenticated>
          <div className="max-w-md mx-auto mt-20">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Добро пожаловать в VideoRent Pro</h2>
              <p className="text-gray-400">Войдите в систему для доступа к каталогу фильмов</p>
            </div>
            <SignInForm />
          </div>
        </Unauthenticated>

        <Authenticated>
          {renderPage()}
        </Authenticated>
      </main>

      <Toaster />
    </div>
  );
}
