<template>
  <div class="grid grid-cols-3 gap-4">
    <div class="article-box" v-for="article in articleList?.data" :key="article.id" @click="handleClick(article.id)">
      <div class="article-image">
        <el-image fit="fill" lazy src="/src/assets/images/article1.jpg" class="image">
          <template #placeholder>
            <div class="errorImage">
              <i class="fas fa-image text-6xl"></i>
            </div>
          </template>
        </el-image>
      </div>
      <div class="article-info">
        <div class="article-title">
          <span>{{ article.article_title }}</span>
        </div>
        <div class="article-meta">
          <span class="text-lg font-medium tooltip-text-overflow">{{ article.article_description }}</span>
          <div class="label">
            <div class="category">
              <span class="title">
                <i class="fas fa-folder-open">分类:</i>
              </span>
              <span class="category-item">
                {{ article.category_name }}
              </span>
            </div>
            <div class="tags">
              <span class="title">
                <i class="fas fa-tags">标签:</i>
              </span>
              <span class="tag-item"> axios的封装 </span>
              <span class="tag-item"> axios的封装 </span>
            </div>
          </div>
        </div>
        <div class="time">
          {{ processTime(article.createdAt) }}
        </div>
        <div class="isDelete" v-if="userInfo?.role === 1" @click.stop="handleRemove(article)">删除</div>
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
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Action } from 'element-plus'
import { ArticleList } from '@/apis/ArticleApi'
import useArticle from '@/hook/useArticle'
import { userStore } from '@/store/user'
import { processTime } from '@/utils/tool'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
const { getArticleList, articleList, removeArticle } = useArticle()
const { userInfo } = storeToRefs(userStore())
await getArticleList()
const router = useRouter()
console.log(articleList.value, 'article')
const handleClick = (articleId: number) => {
  console.log(articleId, 'articleId')
  router.push({ name: 'article', params: { id: articleId } })
}
// 删除文章
const handleRemove = (article: ArticleList) => {
  ElMessageBox.confirm('你确定删除该文章吗?', '提示消息', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    beforeClose: (action, instance, done) => {
      if (action === 'confirm') {
        console.log('sda')
        instance.confirmButtonLoading = true
        instance.confirmButtonText = '加载中'
        removeArticle({ id: article.id })
        // setTimeout(() => {
        //   done()
        //   setTimeout(() => {
        //     instance.confirmButtonLoading = false
        //   }, 300)
        // }, 3000)
      } else {
        done()
      }
    },
  })
    .then(() => {
      ElMessage({
        type: 'success',
        message: '删除成功',
      })
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '取消删除',
      })
    })
}
</script>

<style scoped lang="scss">
.article-box {
  @apply h-[370px] cursor-pointer rounded mb-4 overflow-hidden w-full;
  background-color: rgba($color: #fff, $alpha: 0.9);
  transition: transform 0.3s ease;
  &:hover {
    transform: translateY(-5px);
  }

  .article-image {
    @apply w-full  overflow-hidden;
    height: 10rem;
    .image {
      transition: transform 0.3s ease; /* 设置动画过渡 */
      transform-origin: center;
      @apply h-full w-full;
      &:hover {
        transform: scale(1.1);
      }
    }
  }

  .article-info {
    @apply box-border px-3 py-2 relative;
    height: calc(370px - 10rem);
    .isDelete {
      @apply bg-red-600 text-slate-100 text-sm absolute bottom-4 right-3 rounded-md px-2;
    }
    .article-title {
      width: calc(100% - 6rem);
      @apply text-left py-2 font-semibold;
    }
    .article-meta {
      @apply text-base pt-2;
      .tooltip-text-overflow {
        font-size: 14px;
        color: #666666;
        height: 3rem;
        width: 100%;
        margin-bottom: 10px;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        overflow: hidden;
        -webkit-line-clamp: 2;
      }
      .label {
        @apply text-sm text-zinc-600;
        .title {
          @apply px-2 text-gray-600;
        }
        .category {
          @apply py-1;
          .category-item {
          }
        }
        .tags {
          .tag-item {
            @apply bg-cyan-500 rounded-md text-slate-100 mx-1;
            padding: 2px 3px;
          }
        }
      }
      .article_separation {
        margin: 0 0.4rem;
        font-size: 1.1rem;
        position: relative;
      }
    }
    .time {
      width: 6rem;
      @apply absolute top-0 right-0 text-slate-100 text-center h-8 text-sm py-1 bg-orange-400 rounded-md mt-2 mx-2;
      // background-color: rgba(#494848, $alpha: 0.8);
    }
  }
}
.pagination {
  @apply flex w-full justify-center mt-4;
  .el-pagination {
    justify-content: center; //居中
  }
  :deep(.el-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
    background-color: #05cabd !important; //修改默认的背景色
    color: var(--white);
    cursor: default;
    font-weight: 700;
  }
}
</style>
