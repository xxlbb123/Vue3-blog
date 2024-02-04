<template>
  <el-select
    v-model:FormData="updateData"
    remote
    @visible-change="handleChange"
    placeholder="请选择相关标签"
    :multiple-limit="limit"
    :loading="loading"
    :loading-text="loadingText"
    :multiple="multiple"
    class="select">
    <el-option v-for="item in options" :key="item?.id" :label="item?.tags_name" :value="item?.tags_name" />
  </el-select>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

const props = defineProps({
  FormData: {
    required: true,
  },
  getData: {
    type: Function,
    required: true,
  },
  placeholder: String,
  // 限制多选的最大个数
  limit: {
    type: Number,
    default: 3,
  },
  // 是否正在加载
  loading: {
    type: Boolean,
    defalut: false,
  },
  // 正在加载时的显示内容
  loadingText: {
    type: String,
    defalut: '正在加载',
  },
  // 是否可以多选
  multiple: {
    type: Boolean,
    default: true,
  },
})
const options = ref([])
const emit = defineEmits(['update:FormData'])
const handleChange = async () => {
  const res = await props.getData()
  console.log(res, 'res')
  options.value = res.data
  console.log(options.value, 'options')
}
watch(
  () => props.FormData,
  (newVal) => {
    // updateData.value = props.FormData
    console.log(newVal, 'new')
  },
  { immediate: true },
)
// 更新数据
const updateData = ref([])
</script>

<style scoped></style>
