<template>
  <header-image pageTitle="文章列表" />
  <div class="showList-box">
    <div class="showList-container">
      <div class="title">{{ type == 'category' ? '分类' : '标签' }} - {{ name }}</div>
      <div class="show-articleList">
        <div class="showArticle" v-for="item in articleList?.data" @click="handleArticleClick(item.id)">
          <div class="image">
            <el-image lazy src="/src/assets/images/article2.jpg"></el-image>
          </div>
          <div class="content">
            <p>{{ item.article_title }}</p>
            <span>{{ item.createdAt }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="pagination">
      <el-pagination
        background
        @current-change="getArticleList"
        layout="prev, pager, next"
        :page-count="articleList?.meta?.total_page"
        :page-size="articleList?.meta?.page_size" />
    </div>
  </div>
</template>

<script setup lang="ts">
import useArticle from '@/hook/useArticle'
import { useRoute, useRouter } from 'vue-router'
const { getArticleList, articleList } = useArticle()
const route = useRoute()
const router = useRouter()
const { type, name } = route.query
if (type == 'category') {
  await getArticleList(1, name)
} else {
  await getArticleList(1, undefined, name)
}
console.log(articleList.value)
console.log(articleList.value, 'articleList')
const handleArticleClick = (id: number) => {
  router.push({
    name: 'article',
    params: {
      id,
    },
  })
}
</script>

<style scoped lang="scss">
.showList-box {
  @apply max-w-5xl pt-12 mx-auto;
  height: calc(100vh - 350px);
  .showList-container {
    @apply w-[980px] h-80 bg-white rounded-md py-10 px-8;
    background-color: rgba(47, 54, 54, 0.85);
    .title {
      @apply h-9 text-2xl text-slate-100 mb-2;
    }
    .show-articleList {
      @apply grid grid-cols-4;
    }
    .showArticle {
      transition: transform 0.3s ease;
      &:hover {
        transform: translateY(-5px);
      }
      @apply bg-white mx-2 rounded-md overflow-hidden;
      .image {
        @apply object-cover cursor-pointer overflow-hidden;
        transition: transform 0.3s ease; /* 设置动画过渡 */
        transform-origin: center;
        height: 8rem;
        @apply w-full;
        &:hover {
          transform: scale(1.1);
        }

        .el-image {
          @apply w-full h-full;
        }
      }
      .content {
        // color: #a7a7a7;
        @apply px-3 py-3 text-gray-500;
        p {
          @apply text-lg;
        }
        span {
          @apply text-sm;
        }
        height: 4rem;
        background-image: linear-gradient(to top, #a8edea 0%, #fed6e3 100%);
        // background-image: linear-gradient(to right top, #dc3f1f, #c58700, #a0b940, #75e098, #61fff1);

        // background-image: linear-gradient(to right top, #1fdcc3, #30e5c4, #41eec3, #51f6c2, #61ffc1);
        // background-image: linear-gradient(to right, #eea2a2 0%, #bbc1bf 19%, #57c6e1 42%, #b49fda 79%, #7ac5d8 100%);
        // background-image: linear-gradient(-225deg, #7de2fc 0%, #b9b6e5 100%);
        // background-image: linear-gradient(-225deg, #fffeff 0%, #d7fffe 100%);
      }
    }
  }
  .pagination {
    @apply flex justify-center mt-4;
  }
}
</style>
