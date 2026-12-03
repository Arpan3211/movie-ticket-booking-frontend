import { apiClient } from '@/shared/api/client'

// Public, read-only catalogue (active movies only)
export const listMovies = (params) => apiClient.get('/movies', { params })
export const getMovie = (id) => apiClient.get(`/movies/${id}`)
export const getMovieFilters = () => apiClient.get('/movies/filters')
