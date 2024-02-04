<template>
  <div class="box">
    <div class="container">
      <div class="content">
        <div class="title">{{ type }}</div>
        <div class="list">
          <div
            v-if="route.path.includes('category')"
            class="type"
            :style="{ fontSize: item?.fontSize + 'rem', color: item?.fontColor }"
            v-for="item in categoryList"
            :key="item.id"
            @click="handleClick(item)">
            {{ item.category_name }}
          </div>
          <div
            v-else
            class="type"
            v-for="item in articleTags"
            :key="item.id"
            :style="{ fontSize: item.fontSize + 'rem', color: item.fontColor }"
            @click="handleClick(item)">
            {{ item.tags_name }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useCategory from '@/hook/useCategory.ts'
import useTags from '@/hook/useTags'
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
const route = useRoute()
const { getAllCategory, categoryList } = useCategory()
const { getAllTags, articleTags } = useTags()
if (route.path.includes('category')) {
  await getAllCategory()
} else {
  await getAllTags()
}
console.log(articleTags.value, 'articleTags')

const props = defineProps({
  type: {
    type: String,
    default: '',
  },
})
const router = useRouter()
// 点击跳转
const handleClick = (item) => {
  if (route.path.includes('category')) {
    router.push({
      name: 'showArticleList',
      query: {
        type: 'category',
        name: item.category_name,
      },
    })
  } else {
    router.push({
      name: 'showArticleList',
      query: {
        type: 'tag',
        name: item.tags_name,
      },
    })
  }
}
</script>

<style scoped lang="scss">
.box {
  @apply pt-12 w-full h-full;
  .container {
    @apply max-w-4xl mx-auto;
    .content {
      @apply w-[900px] h-[260px] px-12 py-8 rounded-md mt-12;
      background-color: rgba(47, 54, 54, 0.85);
      .title {
        @apply text-white text-3xl text-center;
      }
      .list {
        @apply flex justify-center mt-3 flex-wrap;
        .type {
          @apply px-4 py-2 mx-3 cursor-pointer;
        }
      }
    }
  }
}
</style>
