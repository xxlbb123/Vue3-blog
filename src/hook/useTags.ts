import { ArticleTags, getArticleTags } from '@/apis/ArticleTags'
import { radnomFontColor, randomFontSize } from '@/utils/tool'
import { ElNotification } from 'element-plus'
import { h, ref } from 'vue'

export default () => {
  let tagsloading = ref<boolean>(true)
  const articleTags = ref<ArticleTags[]>([])
  // 查找所有的文章标签
  const getAllTags = async () => {
    const res = await getArticleTags()
    if (res.code == 200) {
      console.log(res.data, 'data')
      articleTags.value = res.data.map((item) => ({
        ...item,
        fontSize: randomFontSize(),
        fontColor: radnomFontColor(),
      }))
      tagsloading.value = false
    } else {
      ElNotification({
        offset: 70,
        title: '错误提示',
        message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
      })
      tagsloading.value = false
    }
  }

  return {
    tagsloading,
    articleTags,
    getAllTags,
  }
}
