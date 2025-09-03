import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

const client = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('access_token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error)
    else p.resolve(token)
  })
  failedQueue = []
}

client.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalReq = err.config
    if (err.response?.status === 401 && !originalReq._retry) {
      originalReq._retry = true
      const refresh = localStorage.getItem('refresh_token')
      if (!refresh) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('user')
        return Promise.reject(err)
      }

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalReq.headers.Authorization = 'Bearer ' + token
            return axios(originalReq)
          })
          .catch((e) => Promise.reject(e))
      }

      isRefreshing = true
      try {
        const resp = await axios.post(`${API_URL}/accounts/token/refresh/`, { refresh })
        const newAccess = resp.data.access
        localStorage.setItem('access_token', newAccess)
        client.defaults.headers.common.Authorization = 'Bearer ' + newAccess
        processQueue(null, newAccess)
        return client(originalReq)
      } catch (e) {
        processQueue(e, null)
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('user')
        return Promise.reject(e)
      } finally {
        isRefreshing = false
      }
    }
    return Promise.reject(err)
  }
)

export default client
