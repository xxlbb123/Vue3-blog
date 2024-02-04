import { http } from '@/plugin/Axios'
export interface Category {
  id: number
  category_name: string
  fontSize?: number
  fontColor?: string
}
// 获取文章的分类信息
export const getCategory = () => {
  return http.request<Category[]>({
    url: 'category',
    method: 'get',
  })
}
