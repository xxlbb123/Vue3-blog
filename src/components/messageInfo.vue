<template>
  <div class="message-info">
    <el-image :src="jpg" class="image">
      <template #error>
        <div class="image-slot">
          <i class="fas fa-image"></i>
        </div>
      </template>
    </el-image>
    <div class="message-box">
      <div class="Summary">
        <div>
          <p>文章</p>
          <span>{{ total_count }}</span>
        </div>
        <div>
          <router-link :to="{ name: 'category' }">
            <p>分类</p>
            <span>{{ category_count }}</span>
          </router-link>
        </div>
        <div>
          <router-link :to="{ name: 'tag' }">
            <p>标签</p>
            <span>{{ tags_count }}</span>
          </router-link>
        </div>
      </div>
      <div class="other-message">
        <div class="juejin">
          <a href="https://juejin.cn/user/1570577753582632" target="_blank">
            <svg-icon name="juejin" size="38px" />
          </a>
        </div>
        <div class="wechat">
          <div></div>
          <el-image src="/src/assets/images/wechat.png"></el-image>
        </div>
        <div class="qq group">
          <div class="qq-Maintain hidden group-hover:block">
            <el-image src="/src/assets/images/QQ二维码.png"></el-image>
          </div>
          <el-image src="/src/assets/images/qq.png" class="qq-icon"></el-image>
        </div>
      </div>
      <div class="floor">
        <div class="gitee">
          <span class="btn-animated">gitee地址</span>
        </div>
        <div class="my-text">欢迎来到我的博客</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import useArticle from '@/hook/useArticle'
import useTags from '@/hook/useTags'
import useCategory from '@/hook/useCategory'
import jpg from '@/assets/images/messageInfo.jpg'
const { articleList, getArticleList } = useArticle()
const { getAllTags, articleTags } = useTags()
const { getAllCategory, categoryList } = useCategory()
await getArticleList()
await getAllTags()
await getAllCategory()
const total_count = articleList.value?.meta?.total_count
const tags_count = articleTags.value.length
const category_count = categoryList.value.length
</script>
<style scoped lang="scss">
.message-info {
  transition: transform 0.3s ease;
  background-color: rgba($color: #fff, $alpha: 0.75);

  &:hover {
    transform: translateY(-5px);
  }
  @apply w-full h-[30rem]  rounded overflow-hidden cursor-pointer;
  .image {
    @apply w-full h-2/6 object-cover;
    .image-slot {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
      background: var(--el-fill-color-light);
      color: var(--el-text-color-secondary);
      font-size: 30px;
      .el-icon {
        font-size: 30px;
      }
    }
  }
}
.message-box {
  @apply px-6;
  .Summary {
    @apply flex w-full justify-around text-center mt-5;
    p {
      @apply text-lg text-amber-800 font-semibold;
    }
    span {
      @apply text-xl font-bold font-sans;
    }
  }
  .other-message {
    @apply flex justify-around mt-3;
    .wechat {
      @apply w-[40px];
      img {
        @apply w-full;
      }
    }
    .qq {
      @apply w-[40px] relative;
      .qq-Maintain {
        @apply h-0 w-36 absolute -right-6;
        bottom: 310px;
      }
      .qq-icon {
        @apply w-full;
      }
    }
  }
  .floor {
    @apply text-xl text-center font-semibold mt-3;
    .gitee {
      @apply w-full h-8 bg-emerald-500 rounded-md overflow-hidden;
      .btn-animated {
        @apply w-full h-full;
        position: relative;
        display: inline-block;
        color: #ffffff;
        z-index: 1;
        overflow: hidden;
        &::before {
          @apply bg-orange-600;
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transform: scaleX(0);
          z-index: -1;
          transform-origin: left;
          transition: transform 0.45s ease-out;
        }
        &:hover::before {
          transition-timing-function: cubic-bezier(0.45, 1.64, 0.47, 0.66);
          transform: scaleX(1);
        }
      }
    }
    .my-text {
      @apply mt-3 text-cyan-600;
    }
  }
}
</style>
