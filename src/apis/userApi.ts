import { http } from '@/plugin/Axios/index'

export interface User {
  id?: number
  username: string
  avatar?: string
  role?: number
}
interface loginRes extends User {
  access_token: string
  refresh_token: string
}
interface updateUser {
  id: number
  username: string
  avatar: string
  avatarList: Array<{
    url: string
  }>
}
// 登录方法
export const login = (data: Record<string, any>) => {
  return http.request<loginRes>({ url: 'auth/login', data, method: 'post' })
}
// 注册方法
export const register = (data: Record<string, any>) => {
  return http.request({ url: 'auth/register', data, method: 'post' })
}
// // 获取用户信息
export const getUser = () => {
  return http.request<User>({
    url: 'auth/info',
    method: 'get',
  })
}
// 更新用户信息
export const updateUser = (data: Record<string, any>) => {
  return http.request<updateUser>({
    url: 'auth/update',
    method: 'post',
    data,
  })
}
