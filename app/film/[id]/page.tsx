//Brian Hernandez-Prueba tecnica

import Link from 'next/link'
import { getFilmById } from '@/app/actions/films'
import { ArrowLeft, Calendar, User, Users } from 'lucide-react'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{
    id: string
  }>
}

export default async function FilmDetailPage({ params }: Props) {
  const { id } = await params
  const film = await getFilmById(id)

  if (!film) {
    notFound()
  }
    // Formatear la fecha de estreno
  const formattedDate = new Date(film.release_date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors mb-6 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-lg font-medium">Volver al listado</span>
          </Link>

          <h1 className="text-5xl font-bold text-yellow-400 mb-2">
            {film.title}
          </h1>
        </div>

        {}
        <div className="bg-gray-800 rounded-lg p-8 shadow-xl border-2 border-gray-700 space-y-8">
          
          {/* Sinopsis */}
          <div>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-4">Sinopsis</h2>
            <p className="text-gray-300 leading-relaxed text-justify italic">
              {film.opening_crawl}
            </p>
          </div>

          {/* Información de la película */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-700">
            
            {/* Fecha de estreno */}
            <div className="flex items-start gap-3">
              <Calendar className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-400 mb-1">
                  Fecha de estreno
                </h3>
                <p className="text-gray-300">{formattedDate}</p>
              </div>
            </div>

            {/* Director */}
            <div className="flex items-start gap-3">
              <User className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-400 mb-1">
                  Director
                </h3>
                <p className="text-gray-300">{film.director}</p>
              </div>
            </div>

            {/* Productor */}
            <div className="flex items-start gap-3 md:col-span-2">
              <Users className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-400 mb-1">
                  Productor
                </h3>
                <p className="text-gray-300">{film.producer}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  )
}