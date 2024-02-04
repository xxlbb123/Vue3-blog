import { Category, getCategory } from '@/apis/category'
import { ElNotification } from 'element-plus'
import { h, ref } from 'vue'
import { radnomFontColor, randomFontSize } from '@/utils/tool'
export default () => {
  const categoryList = ref<Category[]>([])
  const cateloading = ref<boolean>(true)
  // 获取所有文章分类信息
  const getAllCategory = async () => {
    const res = await getCategory()
    if (res.code == 200) {
      categoryList.value = res.data.map((item) => ({
        id: item.id,
        category_name: item.category_name,
        fontSize: randomFontSize(),
        fontColor: radnomFontColor(),
      }))
      cateloading.value = false
      // return res
    } else {
      ElNotification({
        offset: 70,
        title: '错误提示',
        message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
      })
      cateloading.value = false
      return
    }
  }
  return {
    categoryList,
    cateloading,
    getAllCategory,
  }
}
