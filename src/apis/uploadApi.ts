// 上传图片
import { http } from '@/plugin/Axios/index'
export interface Image {
  url: string
}
export const uploadImg = async (data, articleId: number) => {
  // 创建formData
  console.log(data, 'data')
  const formData = new FormData()
  if (data.raw) {
    formData.append('file', data.raw)
  } else {
    formData.append('file', data)
  }
  console.log(formData, 'formData')
  return http.request<Image>({
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    url: 'upload/images',
    method: 'post',
    data: formData,
    params: {
      id: +articleId,
    },
  })
}
// 删除图片
export const deleteImg = async (data, articleId: number) => {
  console.log(data, 'data')
  // const formData = new FormData()
  // if (data.raw) {
  //   formData.append('file', data.raw)
  // } else {
  //   formData.append('file', data)
  // }
  // formData.append('file', data)
  // console.log(formData, 'formData')
  return http.request<Image>({
    url: 'upload/delete',
    method: 'post',
    params: {
      id: +articleId,
    },
    data,
  })
}
