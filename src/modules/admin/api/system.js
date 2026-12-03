import { apiClient } from '@/shared/api/client'

export const getHealth = () => apiClient.get('/health')
