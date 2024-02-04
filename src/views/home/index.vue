<template>
  <div class="box">
    <div class="home-box">
      <div class="home-left">
        <article-list />
      </div>
      <div class="home-right">
        <message-info />
        <div class="intruct">
          <div class="title">
            <i class="fas fa-clipboard text-2xl text-orange-500 mr-2"></i>
            <span>公告</span>
          </div>
          <div class="content">
            <p>大家好,欢迎来到我的博客,目前博客还在开发阶段,如果那里有bug请留言,我看到后会进行修改</p>
          </div>
        </div>
        <div>
          <el-button @click="aaa">aaa</el-button>
          <el-button @click="bbb">bbb</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { http } from '@/plugin/Axios/index'

const aaa = async () => {
  const res = await http.request({ url: 'auth/aaa' })
  console.log(res, '这个是aaa')
}
const bbb = async () => {
  const res = await http.request({ url: 'auth/bbb' })
  console.log(res, '这个是bbb')
}
</script>

<style scoped lang="scss">
.box {
  .home-box {
    margin: 0 auto;
    min-height: calc(100vh - 110px);
    @apply max-w-7xl px-4 py-20 flex;
    .home-left {
      @apply w-[72%];
    }
    .home-right {
      @apply w-[28%] ml-4;
      .intruct {
        background-color: rgba($color: #fff, $alpha: 0.75);
        transition: transform 0.3s ease;
        &:hover {
          transform: translateY(-5px);
        }
        @apply w-full h-[260px] mt-4 rounded cursor-pointer p-6;
        .title {
          @apply flex items-center;
          span {
            @apply text-xl font-semibold text-gray-700;
          }
        }
        .content {
          color: #5b5e5e;
          font-weight: 700;
          font-size: 17px;
          @apply font-sans;
        }
      }
    }
  }
}
</style>
