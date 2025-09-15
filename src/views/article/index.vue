<template>
  <div class="article-box">
    <header-image :articleInfo="articleInfo" />
    <div class="article-container">
      <div class="article-content">
        <div class="editor" @click="handleEditor" v-if="userInfo?.role === 1">编辑文章</div>
        <MdPreview
          class="mdPreview"
          v-model="mdState.text"
          :editor-id="mdState.id"
          :preview-theme="previewTheme"
          :code-theme="codeTheme" />
        <div class="article-comment">
          <Comment />
        </div>
      </div>
      <div>
        <el-affix :offset="40" target=".page-box">
          <div class="article-catalog">
            <div class="title">目录</div>
            <MdCatalog :editorId="mdState.id" :scrollElement="scrollElement" />
          </div>
        </el-affix>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// :class="{ fixed: IsMdCatalogFix }"
// import 'md-editor-v3/lib/style.css'
import useArticle from '@/hook/useArticle'
import useMarkdown from '@/store/markdown'
import { userStore } from '@/store/user'
import { MdCatalog, MdPreview } from 'md-editor-v3'
import 'md-editor-v3/lib/preview.css'
import { storeToRefs } from 'pinia'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const router = useRouter()
const route = useRoute()
const articleId = route.params.id
const { previewTheme, codeTheme } = storeToRefs(useMarkdown())
const { getOneArticle, articleDetail, articleInfo } = useArticle()
console.log(articleInfo.value, 'articleInfo')

const { userInfo } = userStore()
await getOneArticle(+articleId)
// onMounted(async () => {
//   // 监听滚动事件
//   scrollElement.addEventListener('scroll', handleScroll)
// })
// 目录栏目是否固定
const IsMdCatalogFix = ref(false)
const scrollElement = document.querySelector('.page-box') as HTMLElement
const mdState = ref({
  text: articleDetail.value?.article_content ?? '',
  id: 'my-editor',
  switch: true,
})
// 编辑文章
const handleEditor = () => {
  router.push({ name: 'editor.drafts', params: { id: articleId } })
}
// 滚动函数
// const handleScroll = (e) => {
//   if (scrollElement.scrollTop > 400) {
//     IsMdCatalogFix.value = true
//   } else {
//     IsMdCatalogFix.value = false
//   }
// }

// onBeforeUnmount(() => {
//   scrollElement.removeEventListener('scroll', handleScroll)
// })

// 定义文章信息
</script>
<style scoped lang="scss">
.article-box {
  @apply w-full h-full;
  .article-container {
    @apply flex max-w-7xl  mx-auto mt-12 rounded-md pb-6 px-6;
    .article-content {
      @apply w-[74%] h-full relative;
      .editor {
        @apply absolute -top-9 right-2 z-50 bg-sky-600 px-2 py-1 rounded-md text-white cursor-pointer text-sm;
      }
      .mdPreview {
        @apply rounded-md w-full;
        background-color: rgba(255, 255, 255, 0.85);
      }
      .article-comment {
        @apply w-full mt-8 bg-white h-96 rounded-md py-4 px-6;
      }
    }
    .article-catalog {
      @apply w-[300px] flex  px-3 rounded-md mx-4;
      transition: top 0.3s ease;
      background-color: rgba(255, 255, 255, 0.85);
      min-height: 60px;
      max-height: calc(100vh - 23rem);
      overflow-y: auto;
      flex-shrink: 0;
      .title {
        @apply text-2xl text-slate-800 w-full text-left py-4;
      }
    }
  }
}
</style>
