//Brian Hernandez-Prueba tecnica
import Link from 'next/link'
import { getFilms } from './actions/films'
import { Film } from 'lucide-react'

export default async function HomePage() {
  const films = await getFilms()

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-12">
          <Film className="w-10 h-10 text-yellow-400" />
          <h1 className="text-5xl font-bold text-yellow-400 text-center">
            Star Wars Films
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {films.map((film) => (
            <Link
              key={film.id}
              href={`/film/${film.id}`}
              className="group"
            >
              <div className="bg-gray-800 rounded-lg p-6 shadow-lg border-2 border-gray-700 hover:border-yellow-400 transition-all duration-300 hover:shadow-yellow-400/20 hover:shadow-xl cursor-pointer h-full flex items-center justify-center min-h-32">
                <h2 className="text-2xl font-semibold text-yellow-400 group-hover:text-yellow-300 transition-colors text-center">
                  {film.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>

        {films.length === 0 && (
          <div className="text-center text-gray-400 mt-12">
            <p className="text-xl">No se encontraron películas</p>
          </div>
        )}
      </div>
    </main>
  )
}