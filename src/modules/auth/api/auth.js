import { apiClient } from '@/shared/api/client'

export const signup = (payload) => apiClient.post('/auth/signup', payload)
export const login = (payload) => apiClient.post('/auth/login', payload, { skipAuthRefresh: true })
export const logout = () => apiClient.post('/auth/logout', undefined, { skipAuthRefresh: true })
export const logoutAll = () => apiClient.post('/auth/logout-all')
export const getMe = () => apiClient.get('/auth/me')
