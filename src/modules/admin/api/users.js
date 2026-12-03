import { apiClient } from '@/shared/api/client'

export const listUsers = () => apiClient.get('/users')
export const updateUserRole = ({ id, role }) => apiClient.patch(`/users/${id}/role`, { role })
