import { apiClient } from '@/shared/api/client'

// Admin catalogue management (includes archived movies)
export const adminListMovies = (params) => apiClient.get('/admin/movies', { params })
export const adminGetMovie = (id) => apiClient.get(`/admin/movies/${id}`)
export const createMovie = (body) => apiClient.post('/admin/movies', body)
export const updateMovie = ({ id, ...body }) => apiClient.patch(`/admin/movies/${id}`, body)
export const archiveMovie = (id) => apiClient.delete(`/admin/movies/${id}`)
