<template>
  <div class="auth-box">
    <Suspense>
      <template #default>
        <router-view></router-view>
      </template>
    </Suspense>
    <!-- <router-view> </router-view> -->
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.auth-box {
  background: url('../assets/images/auth.jpg') no-repeat;
  background-attachment: fixed;
  background-size: cover; // 或具体的像素值，比如 '800px'
  @apply w-screen h-screen;
}
</style>
