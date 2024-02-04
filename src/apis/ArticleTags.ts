import { http } from '@/plugin/Axios'
export interface ArticleTags {
  id: number
  tags_name: string
  fontSize?: number
  fontColor?: string
}
export const getArticleTags = () => {
  return http.request<ArticleTags[]>({
    url: 'tags',
    method: 'get',
  })
}
