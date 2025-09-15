<template>
  <div>
    <Suspense>
      <template #default>
        <router-view></router-view>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
