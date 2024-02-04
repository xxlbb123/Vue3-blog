<template>
  <el-tooltip :content="content" placement="top">
    <span class="text-lg font-medium tooltip-text-overflow">{{ content }}</span>
  </el-tooltip>
</template>

<script setup lang="ts">
defineProps({
  content: {
    type: String,
    default: '',
  },
})
</script>

<style scoped lang="scss">
.tooltip-text-overflow {
  font-size: 14px;
  color: #666666;
  height: 3rem;
  width: 100%;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  -webkit-line-clamp: 2;
}
</style>
