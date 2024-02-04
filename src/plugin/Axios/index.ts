import Axios from './Axios'
const http = new Axios({
  baseURL: '/api',
  timeout: 15000,
})

export { http }
