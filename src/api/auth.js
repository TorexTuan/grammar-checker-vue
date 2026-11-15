import apiClient, { setAuthToken, setCsrfToken } from './index'

export const authApi = {
  async csrf() {
    const response = await apiClient.get('/auth/csrf/')
    setCsrfToken(response.csrfToken)
    return response
  },
  me() {
    return apiClient.get('/auth/me/')
  },
  async register(email, password) {
    const response = await apiClient.post('/auth/register/', { email, password })
    setAuthToken(response.token)
    return response
  },
  async login(email, password) {
    const response = await apiClient.post('/auth/login/', { email, password })
    setAuthToken(response.token)
    return response
  },
  async logout() {
    try {
      return await apiClient.post('/auth/logout/', {})
    } finally {
      setAuthToken('')
      setCsrfToken('')
    }
  }
}
