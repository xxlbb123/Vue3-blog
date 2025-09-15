<template>
  <div class="comment-box">
    <div class="comment-total">
      <span>评论: 0</span>
    </div>
    <div class="comment-container">
      <div style="display: flex">
        <div class="commenter-avatar"></div>
        <div class="comment-content" ref="commentContent" :class="Ifocus ? 'focused' : ''">
          <textarea
            class="inputbox"
            placeholder="请友善的表达你的观点"
            @input="handleInput"
            @focus="handleFocus"
            @blur="handleBlur"></textarea>
          <div class="action-box">
            <el-button :disabled="isDisabled">发表</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const Ifocus = ref(false)
const isDisabled = ref(true)
// 在初始加载的过程中获取元素
const commentContent = ref<HTMLElement | null>(null)
const handleInput = (e: Event) => {
  const value = (e.target as HTMLTextAreaElement).value
  isDisabled.value = value.trim() === ''
}
const handleFocus = () => {
  Ifocus.value = true
}
const handleBlur = () => {
  Ifocus.value = false
}
</script>

<style scoped lang="scss">
.comment-box {
  @apply w-full h-full;
  .comment-total {
    @apply font-bold text-xl;
  }

  .comment-container {
    @apply w-full h-fit pt-6;
    .commenter-avatar {
      @apply w-12 h-12 rounded-full bg-gray-300;
    }
    .focused {
      @apply border  border-blue-500  bg-white max-h-80;
    }
    .comment-content {
      @apply flex min-h-[100px] max-h-48 flex-col ml-4 w-full relative rounded-md;
      transition: all 0.3s;
      background-color: #f2f3f5;
      .inputbox {
        @apply w-full  min-h-[50px] max-h-[200px] flex-1 overflow-auto px-4 py-2 rounded-md  outline-none resize-none;
        box-sizing: border-box;
        background-color: #f2f3f5;
        // &:focus {
        //   @apply border  border-blue-500   bg-white h-32;
        //   // outline这个轮廓线会把颜色给盖住
        // }
        &:empty::before {
          content: attr(placeholder);
          color: gray;
        }
        &::placeholder {
          color: gray;
        }
      }
      .action-box {
        @apply flex h-12;
        flex-shrink: 0;
        // Flex-shrink 属性定义了flex项目在必要时如何缩小以适应flex容器。当设置为 0 时，表示项目不会缩小，即使空间不足也不会压缩项目的大小
        align-items: center;
        .el-button {
          @apply absolute right-2 bottom-2 bg-blue-500 text-white px-4 py-1 rounded-md;
        }
      }
    }
  }
}
</style>
