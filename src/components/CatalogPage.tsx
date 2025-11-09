import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface CatalogPageProps {
  onNavigate: (page: 'home' | 'catalog' | 'about' | 'admin' | 'profile' | 'movie') => void;
  onSelectMovie: (movieId: string) => void;
}

export default function CatalogPage({ onNavigate, onSelectMovie }: CatalogPageProps) {
  const [selectedGenre, setSelectedGenre] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"title" | "year" | "rating" | "price">("title");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const movies = useQuery(api.movies.getMovies, { 
    genre: selectedGenre || undefined,
    search: searchQuery || undefined 
  }) || [];
  const genres = useQuery(api.movies.getGenres) || [];

  const handleMovieClick = (movieId: string) => {
    onSelectMovie(movieId);
    onNavigate('movie');
  };

  // Sort movies
  const sortedMovies = [...movies].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = (bValue as string).toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Каталог фильмов</h1>
        <p className="text-gray-400">Найдите идеальный фильм для просмотра</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium mb-2">Поиск</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Название фильма..."
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Genre Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">Жанр</label>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Все жанры</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium mb-2">Сортировать по</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="title">Названию</option>
              <option value="year">Году</option>
              <option value="rating">Рейтингу</option>
              <option value="price">Цене</option>
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <label className="block text-sm font-medium mb-2">Порядок</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="asc">По возрастанию</option>
              <option value="desc">По убыванию</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-gray-400">
        Найдено фильмов: {sortedMovies.length}
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedMovies.map((movie) => (
          <div
            key={movie._id}
            className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all cursor-pointer group"
            onClick={() => handleMovieClick(movie._id)}
          >
            <div className="relative">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-80 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/300x400/374151/9CA3AF?text=No+Image';
                }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  Подробнее
                </button>
              </div>
              {!movie.available && (
                <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm">
                  Недоступен
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 line-clamp-2">{movie.title}</h3>
              <p className="text-gray-400 text-sm mb-2">{movie.genre} • {movie.year}</p>
              <p className="text-gray-400 text-sm mb-2">{movie.duration} мин</p>
              <div className="flex justify-between items-center">
                <span className="text-red-500 font-bold">${movie.price}/день</span>
                <div className="flex items-center">
                  <span className="text-yellow-400">★</span>
                  <span className="ml-1 text-sm">{movie.rating}/10</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedMovies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">Фильмы не найдены</p>
          <p className="text-gray-500">Попробуйте изменить параметры поиска</p>
        </div>
      )}
    </div>
  );
}
