<template>
  <div class="editor">
    <div class="editor-header">
      <div class="left">
        <input type="text" v-model="mdState.article_title" placeholder="请输入文章标题..." class="title" />
      </div>
      <div class="right">
        <button class="btn draft">草稿箱</button>
        <button class="btn express" @click="dialogVisible = true">{{ route.params.id ? '更新' : '发表' }}</button>
      </div>
    </div>
    <div class="editor-content">
      <MdEditor
        class="markdown"
        ref="editorRef"
        :toolbars="toolbars"
        v-model="mdState.article_content"
        @onUploadImg="handelonUploadImg"
        @onDrop="handelDrop"
        @onSave="handelSave">
        <template #defToolbars>
          <Emoji />
          <OriginalImg> </OriginalImg>
        </template>
      </MdEditor>
    </div>
    <div class="dialog">
      <el-dialog :title="route.params.id ? '更新文章' : '发表文章'" :modal="false" v-model="dialogVisible" draggable>
        <el-form :model="articleForm" ref="articleRef" :rules="articleFormRules">
          <el-form-item prop="category_name" label="文章分类">
            <el-select
              v-model="articleForm.category_name"
              placeholder="请选择相关分类内容"
              @visible-change="getAllCategory"
              loading-text="正在加载"
              :loading="cateloading">
              <el-option
                v-for="item in categoryList"
                :key="item.id"
                :label="item.category_name"
                :value="item.category_name" />
            </el-select>
          </el-form-item>
          <el-form-item class="tags" label="文章标签" prop="article_tags">
            <el-select
              v-model="articleForm.article_tags"
              :multiple-limit="3"
              multiple
              placeholder="请选择相关标签"
              @visible-change="getAllTags"
              :loading="tagsloading"
              loading-text="正在加载"
              class="select">
              <el-option v-for="item in articleTags" :key="item.id" :label="item.tags_name" :value="item.tags_name" />
            </el-select>
          </el-form-item>
          <el-form-item prop="article_cover" label="文章封面" class="upload">
            <Upload
              :width="200"
              :height="150"
              :preview="preview"
              v-model:file-list="articleForm.avatarList"
              :articleId="articleId"
              @upload="handleUploadSucess"
              :limit="1" />
          </el-form-item>
          <el-form-item label="编辑简述" prop="article_description">
            <el-input
              v-model="articleForm.article_description"
              maxlength="100"
              placeholder="请输入文章的简要描述"
              show-word-limit
              type="textarea"
              resize="none"
              autosize
              class="description" />
          </el-form-item>
        </el-form>
        <template #footer>
          <span class="dialog-footer">
            <button @click="dialogVisible = false" class="btn cancel">取消</button>
            <button @click="handleConfirm(articleRef)" class="btn identify">
              {{ route.params.id ? '确定更新' : '确定发布' }}
            </button>
          </span>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import 'md-editor-v3/lib/style.css'
import '@vavt/v3-extension/lib/asset/style.css'
import { uploadImg } from '@/apis/uploadApi'
import { OriginalImg, Emoji } from '@vavt/v3-extension'
import useArticle from '@/hook/useArticle'
import useCategory from '@/hook/useCategory'
import useTags from '@/hook/useTags'
import { ElNotification, FormInstance, FormRules } from 'element-plus'
import { ExposeParam, MdEditor } from 'md-editor-v3'
import { h, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { toolbars } from './md.config'
// const toolbars = ['bold', 0, 'underline']
const { articleTags, getAllTags, tagsloading } = useTags()
const { categoryList, getAllCategory, cateloading } = useCategory()
const { createArticle, getOneArticle, articleInfo, updateArtilce } = useArticle()
const preview = ref(false)
const route = useRoute()
const articleId = +route.params.id
onMounted(async () => {
  // 判断此时是否是更新页面
  if (articleId) {
    await getOneArticle(+articleId)
    if (articleInfo.value) {
      const { article_content, article_title, article_cover, article_description, category_name, tagsList } =
        articleInfo.value
      // console.log(tagsList, 'tagList')
      mdState.value.article_content = article_content
      mdState.value.article_title = article_title
      // articleForm.value.article_cover = articleInfo.value?.article_cover as string
      articleForm.value.avatarList = [{ url: article_cover }]
      articleForm.value.article_description = article_description
      articleForm.value.category_name = category_name
      articleForm.value.article_tags = tagsList?.map((item) => item.tag_name) as string[]
      // console.log(articleForm.value, 'article')
    }
  }
})

const mdState = ref({
  article_title: '',
  article_content: '',
})
const editorRef = ref<ExposeParam>()
// 上传图片
const handelonUploadImg = async (files, cb) => {
  const res = await uploadImg(files[0])
  cb([res.data.url])
  console.log(res, 'res')
}

// 推拽方法
const handelDrop = async (e: DragEvent) => {
  e.stopPropagation()
  const files = e.dataTransfer?.files
  if (files?.length) {
    const res = await uploadImg(files[0])
    const imageUrl = res.data.url
    // 获取光标
    // console.log(editorRef.value)
    editorRef.value?.insert(() => {
      return {
        targetValue: `![](${imageUrl})\n`,
        select: true,
        deviationStart: 0,
        deviationEnd: 0,
      }
    })
  }
}
const handelSave = (v, h) => {
  console.log(v)
  h.then((html) => {
    console.log(html, 'html')
  })
}
// 上传文章封面
const handleUploadSucess = (data) => {
  // console.log(data, 'value')
  articleForm.value.article_cover = data.url
}
// 文章的一些信息
const articleForm = ref({
  category_name: '',
  article_tags: [''],
  article_cover: '',
  avatarList: [
    {
      url: '',
    },
  ],
  article_description: '',
})
// 验证图片是否上传
const avatarConfirm = (rule, value, cb) => {
  if (!articleForm.value.avatarList.length) {
    return cb('请上传文章封面')
  }
  cb()
}
// dialog是否显示
const dialogVisible = ref(false)
const articleRef = ref<FormInstance>()
// 获取文章的标签
const handleConfirm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      if (!mdState.value.article_title) {
        ElNotification({
          offset: 70,
          title: '错误提示',
          type: 'error',
          message: h('div', { style: 'color:#f56c6c; font-weight:600' }, '文章标题不能为空'),
        })
        return false
      }
      if (mdState.value.article_content.length < 300) {
        ElNotification({
          offset: 70,
          title: '错误提示',
          type: 'error',
          message: h('div', { style: 'color:#f56c6c; font-weight:600' }, '文章字数太少,至少300字'),
        })
        return false
      } else if (mdState.value.article_content.length > 12000) {
        ElNotification({
          offset: 70,
          title: '错误提示',
          type: 'error',
          message: h('div', { style: 'color:#f56c6c; font-weight:600' }, '文章字数超过上限'),
        })
        return false
      }
      // 上传图片
      console.log(articleForm.value.avatarList[0], 'avatar')
      // const img = await uploadImg(articleForm.value.avatarList[0])
      // console.log(img, 'img')
      // const { avatarList, ...article } = articleForm.value
      // console.log({ ...article, ...mdState.value }, 'sdadads')
      // articleForm.value.article_cover = img.data.url
      const { avatarList, ...article } = articleForm.value
      // console.log(article.article_tags.length)
      if (!articleId) {
        // 如果此时不是文章更新
        await createArticle({ ...article, ...mdState.value })
      } else {
        const updateData = { article, ...mdState.value }
        console.log(updateData, 'updateData')
        await updateArtilce(articleId, updateData)
      }
      // if (img.code == 200) {

      // }
      console.log(articleForm.value, 'articleForm')
    } else {
      return false
    }
  })
}
// 文章表单的验证规则
const articleFormRules = ref<FormRules<typeof articleForm.value>>({
  category_name: [{ required: true, message: '请选择一个分类标签' }],
  article_cover: [{ required: true, validator: avatarConfirm }],
  article_tags: [{ required: true, message: '请至少选择一个标签' }],
  article_description: [{ required: true, message: '请简要描述一下文章' }],
})
</script>

<style scoped lang="scss">
.editor {
  .btn {
    @apply text-base  text-white px-4 py-1 mx-2 rounded;
  }
  @apply w-screen h-screen;
  .editor-header {
    @apply flex w-full h-20 py-3 px-8 items-center justify-between;
    .left {
      @apply h-full;
      .title {
        @apply placeholder:text-2xl h-full text-2xl ml-2 w-80;
        outline: none;
      }
    }
    .right {
      .draft {
        @apply border border-sky-600 text-sky-600;
      }
      .express {
        @apply bg-sky-600;
      }
    }
  }
  .editor-content {
    height: calc(100% - 80px);
    .markdown {
      @apply h-full;
    }
  }
  .dialog {
    :deep(.el-dialog__body) {
      @apply px-14;
    }
    :deep(.el-form-item__content) {
      @apply ml-3;
    }
    :deep(.el-form-item__label) {
      @apply text-slate-800;
    }
    .tags {
    }
    .select {
      :deep(.el-input) {
        @apply w-[420px];
      }
    }
    .upload {
      @apply flex items-center;
      // .upload-demo {
      //   :deep(.el-upload) {
      //     @apply w-52 h-12;
      //   }
      // }
    }
    .description {
      @apply w-[350px] h-[150px];
      :deep(.el-textarea description) {
        width: 100% !important;
        height: 100% !important;
      }
      :deep(.el-textarea__inner) {
        width: 100% !important;
        height: 100% !important;
      }
    }
    .dialog-footer {
      .cancel {
        @apply border border-sky-600 text-sky-600;
      }
      .identify {
        @apply bg-sky-600;
      }
    }
  }
}
</style>
