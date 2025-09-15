import { http } from '@/plugin/Axios'
import { log } from 'console'

export interface ArticleList {
  id: number
  article_title: string
  article_cover: string
  category_name: string
  createdAt: string
  updatedAt: string
  article_content: string
  article_description: string
  category_id: number
  is_top?: number
  thumbs_up: number
  tagsList?: Array<{
    id: number
    tags_name: string
  }>
}

export interface Pagination {
  current_page: number
  total_page: number
  page_size: number
  total_count?: number
}
// 获取文章列表
export const getArticle = (pageNumber: number, categoryName?: string, tagName?: string) => {
  console.log(pageNumber, 'pageNumber')

  return http.request<ArticleList[], Pagination>({
    url: 'article',
    method: 'get',
    params: {
      pageNumber,
      categoryName,
      tagName,
    },
  })
}
// 获取某一篇文章
export const getOne = (id: number) => {
  return http.request<ArticleList>({ url: `article/${id}`, method: 'get' })
}
// 创建一篇文章
export const createOneArticle = (data: Record<string, any>) => {
  return http.request({
    url: 'article/create',
    method: 'post',
    data,
  })
}
// 更新文章
export const updateOneArticle = (id: number, data: Record<string, any>) => {
  return http.request({
    url: 'article/update',
    method: 'post',
    params: {
      id,
    },
    data,
  })
}
// 删除文章
export const deleteOneArticle = (id: number, data: Record<string, any>) => {
  return http.request({
    url: 'article/delete',
    method: 'post',
    params: {
      id,
    },
    data,
  })
}
