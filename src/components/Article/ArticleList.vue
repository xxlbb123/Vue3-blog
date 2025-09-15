<template>
  <div class="gap-4">
    <div class="article-box" v-for="article in articleList?.data" :key="article.id" @click="handleClick(article.id)">
      <div class="article-image">
        <el-image fit="cover" lazy src="/src/assets/images/article1.jpg" class="image">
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
              <span v-if="article.tagsList?.length">
                <span class="tag-item" v-for="tagitem in article.tagsList" :key="tagitem.id"
                  >{{ tagitem.tags_name ? tagitem.tags_name : '无标签' }}
                </span>
              </span>
              <span v-else class="tag-item">无标签</span>
            </div>
          </div>
        </div>
        <div class="time">发表于:{{ processTime(article.createdAt) }}</div>
        <div class="isDelete" v-if="userInfo?.role === 1" @click.stop="handleRemove(article)">删除</div>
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
</template>

<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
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
  @apply flex  cursor-pointer rounded mb-4 overflow-hidden  w-full  h-56;
  background-color: rgba($color: #fff, $alpha: 0.9);
  transition: transform 0.3s ease;
  &:hover {
    transform: translateY(-5px);
  }

  .article-image {
    @apply overflow-hidden h-full;
    flex: 1;
    .image {
      @apply w-full h-full;
      transition: transform 0.3s ease; /* 设置动画过渡 */
      transform-origin: center;
      &:hover {
        transform: scale(1.1);
      }
    }
  }

  .article-info {
    @apply box-border px-6 py-4 relative;
    flex: 1.5;
    .isDelete {
      @apply bg-red-600 text-slate-100 text-sm absolute bottom-4 right-3 rounded-md px-2;
    }
    .article-title {
      width: calc(100% - 6rem);
      @apply py-2 font-semibold text-2xl  text-gray-800 text-center;
    }
    .article-meta {
      @apply text-base pt-2;
      .tooltip-text-overflow {
        @apply text-base h-10 w-full mb-3;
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
      @apply absolute bottom-4 right-6  text-white text-center   text-sm py-2 px-3 font-semibold bg-orange-400 rounded-md mt-2 mx-2;
      // background-color: rgba(#494848, $alpha: 0.8);
    }
  }
}
.pagination {
  @apply w-full  mb-4;
  .el-pagination {
    @apply mb-4;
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
