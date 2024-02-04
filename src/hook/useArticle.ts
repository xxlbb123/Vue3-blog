import { h, ref } from 'vue'
import {
  ArticleList,
  Pagination,
  createOneArticle,
  deleteOneArticle,
  getArticle,
  getOne,
  updateOneArticle,
} from '@/apis/ArticleApi'
import util from '../utils/request'
import { ElNotification } from 'element-plus'

export default () => {
  let articleList = ref<ResponseResult<ArticleList[], Pagination>>()
  let articleDetail = ref<ArticleList>()
  const articleInfo = ref<ArticleList>()
  let category_name: null | string = null
  let tag_name: null | string = null
  // 获取文章列表
  const getArticleList = async (pageNumber: number = 1, categoryName?: string, tagName?: string) => {
    if (categoryName) category_name = categoryName
    if (tagName) tag_name = tagName
    console.log(category_name, 'category')
    console.log(tag_name, 'tagName')
    console.log(pageNumber, 'pageNumber')

    const res = await getArticle(pageNumber, category_name, tag_name)
    if (res.code == 200) {
      articleList.value = res
    } else {
      ElNotification({
        title: '错误提示',
        type: 'error',
        offset: 70,
        message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
      })
      return
    }
  }
  // 获得某一篇文章
  const getOneArticle = async (id: number) => {
    const res = await getOne(id)
    if ((res.code = 200)) {
      articleDetail.value = res.data
      const { is_top, ...rest } = articleDetail.value
      articleInfo.value = rest
      // console.log(articleInfo.value, 'articleInfo')
    } else {
      ElNotification({
        title: '错误消息',
        offset: 70,
        message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
        type: 'error',
      })
      return
    }
  }
  // 创建一篇文章
  const createArticle = util.request(async (data) => {
    await createOneArticle(data)
    // console.log(res.data, 'createArticle')
  })
  // 更新文章
  const updateArtilce = async (id: number, data: Record<string, any>) => {
    await updateOneArticle(id, data)
  }
  // 删除文章
  const removeArticle = async (id: number, data: Record<string, any>) => {
    await deleteOneArticle(id, data)
  }
  // 更改页码
  return {
    articleList,
    articleDetail,
    articleInfo,
    getArticleList,
    removeArticle,
    getOneArticle,
    createArticle,
    updateArtilce,
  }
}
