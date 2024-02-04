import { userStore } from '@/store/user'
import storage from '@/utils/storage'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axios from 'axios'
import { ElNotification } from 'element-plus'
import { h } from 'vue'
interface PendingTask {
  config: AxiosRequestConfig
  resolve: Function
}
export default class Axios {
  private instance: AxiosInstance
  private promise: Promise<AxiosResponse> | null = null
  // private refreshing = false
  // private failedQueue: PendingTask[] = []
  constructor(config: AxiosRequestConfig) {
    // 创建axios实例
    this.instance = axios.create(config)
    this.interceptor()
  }
  private interceptor() {
    this.interceptorsRequest()
    this.interceptorsResponse()
  }
  // 请求方法
  public async request<T, M = {}, D = ResponseResult<T, M>>(config: AxiosRequestConfig): Promise<D> {
    return new Promise(async (reslove, reject) => {
      try {
        const response = await this.instance.request<D>(config)
        console.log(response, 'response')
        reslove(response.data)
      } catch (error) {
        console.log('error')
        reject(error)
      }
    })
  }
  // 刷新token
  async refreshToken() {
    if (this.promise) return this.promise
    this.promise = new Promise(async (reslove) => {
      const res = await this.instance.request({
        url: 'auth/refresh',
        method: 'get',
        params: {
          refresh_token: storage.getItem('refresh_token'),
        },
      })
      storage.setItem('access_token', res.data?.access_token || '')
      storage.setItem('refresh_token', res.data?.refresh_token || '')
      reslove(res)
    })
    this.promise.finally(() => {
      this.promise = null
    })
    return this.promise
  }
  // 请求拦截器
  private interceptorsRequest() {
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const accessToken = storage.getItem('access_token')
        if (accessToken) {
          config.headers.Authorization = 'Bearer ' + accessToken
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      },
    )
  }
  // 拦截器
  private interceptorsResponse() {
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        return response
      },
      async (error) => {
        console.log(error.response)
        let { data, config } = error.response
        // 这里面这样判断的原因是如果refreshToken的接口也错误，避免陷入死循环
        if (data.code === 401 && !config.url.includes('auth/refresh')) {
          const res = await this.refreshToken()
          if (res.status === 200) {
            return this.instance.request(config)
          } else {
            // 需要登录，token过期
            ElNotification({
              title: '错误提示',
              message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, data.message),
              customClass: 'Notification',
              duration: 4000,
              offset: 70,
            })
            const { clearUserInfo } = userStore()
            clearUserInfo()
          }
        } else {
          console.log(error.response, 'error.response')

          return error.response
        }
      },
    )
  }
}
