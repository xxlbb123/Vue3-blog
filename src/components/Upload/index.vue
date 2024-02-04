<template>
  <div>
    <el-upload
      action="#"
      :limit="limit"
      :class="[!preview && showUpload ? '' : 'hide-upload']"
      list-type="picture-card"
      :multiple="multiple"
      :auto-upload="false"
      v-model:file-list="uploadFileList"
      :on-change="uploadChange"
      :http-request="httpRequest"
      :on-success="handleAvatarSuccess"
      ref="upload"
      class="upload">
      <el-icon><Plus /></el-icon>
      <template #file="{ file }">
        <el-image lazy fit="cover" :style="{ width: width + 'px', height: height + 'px' }" :src="file.url" />
        <span class="el-upload-list__item-actions">
          <span class="el-upload-list__item-preview" @click="handlePictureCardPreview(file)">
            <el-icon><zoom-in /></el-icon>
          </span>
          <span v-if="!preview" class="el-upload-list__item-delete" @click="handleRemove(file)">
            <el-icon> <Delete /></el-icon>
          </span>
        </span>
      </template>
    </el-upload>
    <el-image-viewer
      v-if="dialogVisble"
      :url-list="uploadFileList.map((v) => v.url)"
      :initial-index="previewIndex"
      @close="handleCloseImageView" />
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['update:fileList', 'change', 'upload'])
import type { UploadProps, UploadUserFile } from 'element-plus'
import { PropType, nextTick, ref, watch } from 'vue'
const uploadURL = import.meta.env
console.log(uploadURL, 'upload')
import { deleteImg, uploadImg } from '@/apis/uploadApi'
const props = defineProps({
  fileList: {
    type: Array as PropType<UploadUserFile[]>,
    default: () => {},
  },
  limit: {
    type: Number,
    default: 1,
  },
  preview: {
    type: Boolean,
    default: true,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  width: {
    type: Number,
    default: 140,
  },
  height: {
    type: Number,
    default: 140,
  },
  articleId: {
    type: Number,
  },
})
const upload = ref()
const articleId = props.articleId as number
const upWidth = props.width + 'px'
const upHeight = props.height + 'px'
const uploadFileList = ref<UploadUserFile[]>([])
const showUpload = ref(true)
const previewIndex = ref(0)
// 是否展示预览图片
const dialogVisble = ref(false)
const uploadChange = () => {
  nextTick(() => {
    if (uploadFileList.value.length >= props.limit) {
      showUpload.value = false
    }
    emit('change', uploadFileList.value)
    emit('update:fileList', uploadFileList.value)
  })
  upload.value.submit()
}
// 上传图片
const httpRequest = async () => {
  const img = await uploadImg(uploadFileList.value[0], +articleId)
  emit('upload', img)
  // console.log(img, 'img')
}
// 上传图片成功返回
const handleAvatarSuccess: UploadProps['onSuccess'] = (response, uploadFile) => {
  console.log(response, 'response')
}
// 关闭图片预览
const handleCloseImageView = () => {
  previewIndex.value = 0
  dialogVisble.value = false
}
// 图片预览功能
const handlePictureCardPreview = (file) => {
  const index = uploadFileList.value.findIndex((v) => v.uid == file.uid)
  previewIndex.value = index
  dialogVisble.value = true
}
// 删除图片
const handleRemove = async (file) => {
  if (file) {
    console.log(file, 'file')
    const { url } = file
    const index = uploadFileList.value.findIndex((file) => file.url == url)
    if (index != -1) {
      // 删除功能还要在后端数据库中一并删除图片
      // deleteImg()
      console.log(uploadFileList.value, 'uploadFileList')
      console.log(articleId, 'articleId')
      // 删除文章中关联的图片地址，并且删除minio上面的图片
      const deleteMessage = await deleteImg(uploadFileList.value[0], +articleId)
      uploadFileList.value.splice(index, 1)
    }
    showUpload.value = true
    emit('change', uploadFileList.value)
    emit('update:fileList', uploadFileList.value)
  }
}
watch(
  () => props.fileList,
  (newVal) => {
    if (newVal) {
      uploadFileList.value = newVal
      emit('change', newVal)
      console.log(newVal, 'newVal')
    }
    if (newVal.length >= props.limit) {
      showUpload.value = false
    }
    if (!newVal.length) {
      showUpload.value = true
    }
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>

<style scoped lang="scss">
.upload {
  :deep(.el-upload--picture-card) {
    width: v-bind(upWidth);
    height: v-bind(upHeight);
  }
  :deep(.el-upload-list__item) {
    width: v-bind(upWidth) !important;
    height: v-bind(upHeight) !important;
  }
}

.image {
  @apply rounded-full cursor-pointer;
}

.hide-upload {
  :deep(.el-upload--picture-card) {
    display: none;
  }
}
</style>
