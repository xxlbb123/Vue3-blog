<template>
  <div class="page-box" ref="pageBox">
    <div>
      <Suspense>
        <template #default>
          <div>
            <pageheader :scrollTop="scrollTop" />
            <router-view v-slot="{ Component }">
              <transition enter-active-class="animate__animated animate__fadeIn">
                <component :is="Component" />
              </transition>
            </router-view>
          </div>
        </template>
      </Suspense>
    </div>
  </div>
</template>
<script setup lang="ts">
// leave-active-class="animate__animated animate__fadeIn"
// import  from "../assets/sakura.js"
import { onMounted, ref, onUnmounted } from 'vue'
const pageBox = ref<HTMLElement | null>()
let scrollTop = ref(0)
const handleScroll = () => {
  if (pageBox.value) {
    scrollTop.value = pageBox.value.scrollTop
  }
}
onMounted(() => {
  if (pageBox.value) {
    pageBox.value.addEventListener('scroll', handleScroll)
  }
})
onUnmounted(() => {
  console.log('Component is unmounted')
  if (pageBox.value) {
    pageBox.value.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
.page-box {
  background: url('../assets/images/123.jpg') no-repeat;
  background-size: cover;
  @apply w-screen h-screen;
  overflow-y: scroll;
}
</style>
