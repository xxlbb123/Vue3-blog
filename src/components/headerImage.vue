<template>
  <div class="header fadeDown" :style="getBgkImage">
    <div class="article-main" v-if="route.path.includes('article') && !route.path.includes('articleList')">
      <div class="title">
        <span>{{ articleInfo?.article_title }} </span>
      </div>
      <div class="message">
        <div class="time">
          <span class="mr-2">
            <i class="fas fa-calendar-days"></i>
            发表于{{ articleInfo?.createdAt }}
          </span>
          <span>
            <i class="fas fa-clock"></i>
            更新于{{ articleInfo?.updatedAt }}
          </span>
        </div>
        <div>
          <span class="type">
            <i class="fas fa-folder-open"> </i>
            {{ articleInfo?.category_name }}
          </span>
          <span class="tag" v-for="(tag, index) in articleInfo?.tagsList" :key="tag.id">
            <i class="fas fa-tags"></i>
            {{ tag.tag_name }}
          </span>
          <span>
            <i class="fas fa-thumbs-up"></i>
            点赞数 : {{ articleInfo?.thumbs_up }}
          </span>
        </div>
      </div>
    </div>
    <div v-else class="other-main">
      {{ pageTitle }}
    </div>
  </div>
</template>

<script setup lang="ts">
// import { ArticleInfo } from '@/hook/useArticle'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { ArticleList } from '@/apis/ArticleApi'
const props = defineProps<{
  articleInfo?: ArticleList
  bgUrl?: string
  pageTitle?: string
}>()
const route = useRoute()
// 获取背景图片
const getBgkImage = computed(() => {
  let url
  // 如果当前路径是文章
  if (route.path.includes('/article')) {
    url = props.articleInfo?.article_cover || 'http://123.249.69.20:9000/blog/%E9%BB%98%E8%AE%A4%E8%83%8C%E6%99%AF.jpg'
  } else if (route.path.includes('/category')) {
    url = 'http://123.249.69.20:9000/blog/%E9%BB%98%E8%AE%A4%E8%83%8C%E6%99%AF.jpg'
  } else if (route.path.includes('/home')) {
    url = 'http://123.249.69.20:9000/blog/49a0585b4e784a7e9c7b57d7ee67dcf5.jpg'
  }
  if (props.bgUrl) {
    url = props.bgUrl || 'http://123.249.69.20:9000/blog/%E9%BB%98%E8%AE%A4%E8%83%8C%E6%99%AF.jpg'
  }
  console.log(url, 'URL')

  return { background: `url(${url}) 50% 30%` }
})
console.log(getBgkImage.value, 'getBgkImage')
</script>

<style scoped lang="scss">
@keyframes fadeDown {
  0% {
    transform: translateY(-30px);
    opacity: 0.9;
  }
  100% {
    transform: translateY(0px);
    opacity: 1;
  }
}
.fadeDown {
  animation: fadeDown 0.6s ease-in-out forwards;
}
.header {
  @apply h-[350px] flex justify-center items-center w-full relative;

  // 设置背景图片大小覆盖整个元素
  background-size: cover;
  background-position: 50% 30%;
  background-repeat: no-repeat;
  &::before {
    @apply w-full h-full absolute;
    content: '';
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 7, $alpha: 0.3);
  }
  .article-main {
    z-index: 999;
    @apply text-slate-50;
    .title {
      @apply text-4xl  mb-3 z-20 text-center;
    }
    .message {
      @apply text-base text-center;
      .type {
        @apply mr-2;
      }
      .tag {
        @apply mr-2;
      }
    }
  }
  .other-main {
    @apply flex justify-center items-center text-5xl text-white;
    z-index: 999;
    text-shadow: 0px 1px 0px #c0c0c0, 0px 2px 0px #b0b0b0, 0px 3px 0px #a0a0a0, 0px 4px 0px #909090,
      0px 5px 10px rgba(0, 0, 0, 0.9);
  }
}
</style>
