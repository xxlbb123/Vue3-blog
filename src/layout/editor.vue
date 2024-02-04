<template>
  <div>
    <Suspense>
      <template #default>
        <router-view></router-view>
      </template>
    </Suspense>
    <!-- <router-view></router-view> -->
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
