//Brian Hernandez-Prueba tecnica

'use server'

export interface Film {
  id: string
  title: string
  opening_crawl: string
  director: string
  producer: string
  release_date: string
  url: string
}

const API_BASE = 'https://swapi.info/api'

export async function getFilms(): Promise<Film[]> {
  try {
    const response = await fetch(`${API_BASE}/films`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      throw new Error('Error al obtener películas')
    }
    
    const data = await response.json()
    
    // Extraer el ID de la URL de cada película
    return data.map((film: Film) => ({
      ...film,
      id: film.url.split('/').filter(Boolean).pop() || ''
    }))
  } catch (error) {
    console.error('Error fetching films:', error)
    return []
  }
}

 // Obtener detalles de una película por ID
export async function getFilmById(id: string): Promise<Film | null> {
  try {
    const response = await fetch(`${API_BASE}/films/${id}`, {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      throw new Error('Error al obtener película')
    }
    
    const film = await response.json()
    
    return {
      ...film,
      id: film.url.split('/').filter(Boolean).pop() || id
    }
  } catch (error) {
    console.error('Error fetching film:', error)
    return null
  }
}