<template>
  <div class="pageheader" :class="headerState.headerClass">
    <div class="left-container">
      <a href="#">阿飞的博客</a>
    </div>
    <div class="right-container">
      <a>
        <span @click="dialogVisible = true"> <i class="fab fa-sistrix cursor-pointer text-base"> </i> </span>
      </a>
      <el-dialog v-model="dialogVisible" title="搜索" width="800" class="h-4/6">
        <div class="dialog_container">
          <div class="search">
            <el-input placeholder="请输入搜索内容" v-model="searchInput" @input="handleSearch">
              <template #prefix>
                <div class="search_icon">
                  <i class="fab fa-sistrix font-bold r"></i>
                </div>
              </template>
            </el-input>
          </div>
        </div>
      </el-dialog>
      <router-link :to="{ name: 'editor.new' }" v-show="userInfo?.role === 1">
        <button class="btn">新建文章</button>
      </router-link>
      <router-link :to="{ name: 'home.page' }">
        <i class="fas fa-house">主页</i>
      </router-link>
      <a href="">
        <i class="fas fa-hourglass-start"> 时间轴</i>
      </a>
      <router-link :to="{ name: 'category' }">
        <i class="fas fa-file-lines">文章分类</i>
      </router-link>
      <router-link :to="{ name: 'message' }">
        <i class="fas fa-comment-dots"></i>
        留言板
      </router-link>
      <a href="">
        <i class="fas fa-lightbulb"></i>
        生活点滴
      </a>
      <div class="avatar group">
        <template v-if="infoFlag">
          <el-image :src="userInfo?.avatar ? userInfo.avatar : baseAvatar" alt="" class="image" />
          <section class="dropdown-list h-0 group-hover:h-28">
            <div class="dropdown-item">
              <span>
                <router-link :to="{ name: 'userCenter' }">
                  <i class="fas fa-user"></i>
                  个人中心
                </router-link>
              </span>
            </div>
            <div class="dropdown-item">
              <span @click="handleLogout">
                <i class="fas fa-power-off mr-l"></i>
                退出登录
              </span>
            </div>
            <div class="dropdown-item" v-if="userInfo?.role === 1">
              <span>
                <i class="fas fa-calendar mr-1"></i>
                创作文章
              </span>
            </div>
          </section>
        </template>
        <template v-else>
          <router-link :to="{ name: 'auth.login' }" class="hover:text-cyan-600">
            <i class="fas fa-user-large"></i>
            登录
          </router-link>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useAuth from '@/hook/useAuth'
import { userStore } from '@/store/user'
import { storeToRefs } from 'pinia'
import { defineProps, ref, watch } from 'vue'
const { handleLogout, getUserInfo, userRole } = useAuth()
const { infoFlag, userInfo } = storeToRefs(userStore())
import baseAvatar from '@/assets/images/background3.png'
const dialogVisible = ref(false)
const searchInput = ref()

// 获取输入框中的文本信息并请求接口数据
const handleSearch = (value: string) => {
  console.log(value)
}
// 判断是否有用户信息
const props = defineProps({
  scrollTop: {
    type: Number,
    default: 0,
  },
})

const headerState = ref({
  headerClass: '',
  startScrollTop: 0,
})
// 监听传递过来的scroppTop
watch(
  () => props.scrollTop,
  (newVal) => {
    const { startScrollTop } = headerState.value
    if (newVal <= 50) {
      headerState.value.headerClass = 'fixed-header'
      headerState.value.startScrollTop = props.scrollTop
      return
    }
    if (startScrollTop > newVal) {
      // console.log('sdad')
      headerState.value.headerClass = 'fixed-header'
    } else if (startScrollTop <= props.scrollTop) {
      headerState.value.headerClass = 'hide-header'
    }
    headerState.value.startScrollTop = props.scrollTop
  },
)

// 滚动函数
</script>

<style scoped lang="scss">
.pageheader {
  background-color: rgba($color: #1e293b, $alpha: 0.7);
  top: 0;
  left: 0;
  position: fixed;
  z-index: 2000;
  font-size: 15px;
  @apply w-full h-[50px] flex items-center px-5 justify-between py-1;

  .left-container {
    a {
      @apply text-xl text-slate-200 font-bold font-mono;
    }
  }

  .right-container {
    @apply flex items-center h-full;
    a {
      @apply px-5 text-slate-200 hover:text-sky-600 font-semibold;
      .btn {
        @apply py-1 px-2 rounded-md bg-sky-600    hover:text-white;
      }
    }
    .avatar {
      @apply flex h-full w-14 justify-end items-center cursor-pointer relative mr-8 text-slate-100;
      a {
        @apply px-0;
      }
      .image {
        @apply rounded-full w-10 h-10;
        &:hover {
          transform: rotate(360deg);
          transition: all 0.8s;
        }
      }
      .dropdown-list {
        background-color: rgba($color: #1e293b, $alpha: 0.6);
        font-size: 15px;
        @apply absolute flex flex-col justify-center  top-12 w-[150px] text-left text-slate-100 px-4 font-semibold rounded overflow-hidden transition-all duration-300 ease-in-out;
        .dropdown-item {
          @apply py-2 h-[50px];
          a {
            @apply px-0;
          }
        }
      }
    }
  }
}
.hide-header {
  animation-name: hideHeader;
  animation-duration: 0.8s;
  animation-fill-mode: forwards;
}

.dialog_container {
  .search {
    .search_icon {
      @apply text-base text-teal-600;
    }
  }
}
.fixed-header {
  animation-name: header;
  animation-duration: 0.8s;
  animation-fill-mode: forwards;
}
@keyframes header {
  0% {
    transform: translateY(-52px);
  }

  100% {
    transform: translateY(0px);
  }
}
@keyframes hideHeader {
  0% {
    transform: translateY(0px);
  }

  100% {
    transform: translateY(-52px);
  }
}
</style>
