<template>
  <div class="article-header">
    <div class="article-top-main">
      <div class="article-title">
        <span>{{ articleInfo.article_title }} </span>
      </div>
      <div class="article-message">
        <div class="time">
          <span class="mr-2">
            <i class="fas fa-calendar-days"></i>
            发表于{{ articleInfo.createdAt }}
          </span>
          <span>
            <i class="fas fa-clock"></i>
            更新于{{ articleInfo.updatedAt }}
          </span>
        </div>
        <div>
          <span class="article-type">
            <i class="fas fa-folder-open"> </i>
            {{ articleInfo.category_name }}
          </span>
          <span class="article-tag">
            <i class="fas fa-tags"></i>
            文章的标签
          </span>
          <span>
            <i class="fas fa-thumbs-up"></i>
            点赞数 : {{ articleInfo.thumbs_up }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArticleInfo } from '@/hook/useArticle'
const { articleInfo } = defineProps<{
  articleInfo: ArticleInfo
}>()
</script>

<style scoped lang="scss">
.article-header {
  @apply h-[320px] flex justify-center items-center w-full relative;
  // 设置背景图片大小覆盖整个元素
  background: url('../../assets/images/article2.jpg') 50% 30%;
  background-size: cover;
  &::before {
    @apply w-full h-full absolute;
    content: '';
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 7, $alpha: 0.1);
  }
  .article-top-main {
    z-index: 999;
    @apply text-slate-50;
    .article-title {
      @apply text-4xl  mb-3 z-20 text-center;
    }
    .article-message {
      @apply text-base text-center;
      .article-type {
        @apply mr-2;
      }
      .article-tag {
        @apply mr-2;
      }
    }
  }
}
</style>
