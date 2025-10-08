import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://iko-backend.onrender.com/api'
})

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Intercepteur pour gérer les erreurs d'authentification
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Token invalide ou expiré, déconnecter l'utilisateur
      localStorage.removeItem('token')
      // Afficher un message d'avertissement
      alert('Votre session a expiré. Veuillez vous reconnecter.')
      // Rediriger vers la page de connexion
      window.location.href = '/login'
    } else if (error.response?.status >= 500) {
      // Erreur serveur
      alert('Erreur serveur. Veuillez réessayer plus tard.')
    } else if (error.response?.status === 429) {
      // Rate limiting
      alert('Trop de tentatives. Veuillez attendre avant de réessayer.')
    }
    return Promise.reject(error)
  }
)

export default api
