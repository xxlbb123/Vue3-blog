<template>
  <div class="w-screen h-screen flex justify-center items-center">
    <div class="register-container">
      <div class="register">
        <div class="registerForm">
          <!-- Heading -->
          <h1 class="text-2xl font-semibold">欢迎回来</h1>
          <small class="text-gray-400">欢迎回来，请输入你的信息</small>
          <!-- Form -->
          <el-form class="mt-4" :model="registerForm" :rules="rules" ref="formRef">
            <div class="mb-3">
              <label class="mb-2 block text-xs font-semibold">用户名</label>
              <el-form-item prop="username">
                <el-input v-model="registerForm.username" placeholder="请输入用户名"></el-input>
              </el-form-item>
            </div>

            <div class="mb-3">
              <label class="mb-2 block text-xs font-semibold">密码</label>
              <el-form-item prop="password">
                <el-input
                  v-model="registerForm.password"
                  type="password"
                  show-password
                  placeholder="请输入8-16位由字母和数字组成的密码"></el-input>
              </el-form-item>
              <label class="mb-2 block text-xs font-semibold">确认密码</label>
              <el-form-item prop="confirmPassword">
                <el-input
                  v-model="registerForm.confirmPassword"
                  type="password"
                  show-password
                  placeholder="请输入8-16位由字母和数字组成的密码"></el-input>
              </el-form-item>
            </div>

            <div class="mb-3">
              <el-form-item>
                <el-button type="primary" class="w-full" color="#7e22ce" @click="handleSubmit(formRef)">
                  注册
                </el-button>
              </el-form-item>
            </div>
          </el-form>
          <!-- Footer -->
          <div class="text-center">
            <span class="text-sm text-gray-400 font-semibold">已有账户？</span>
            <router-link
              :to="{ name: 'auth.login' }"
              class="text-sm font-semibold text-purple-700 cursor-pointer inline-block"
              >前往登录
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FormInstance, FormRules } from 'element-plus'
import { ref } from 'vue'
import useAuth from '@/hook/useAuth'
const { registerForm, validateConfirm, validatePassword, handleRegister } = useAuth()

const formRef = ref<FormInstance>()
const rules = ref<FormRules<typeof registerForm.value>>({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, max: 16, message: '请输入8-16位的密码', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次确认密码', trigger: 'blur' },
    { min: 8, max: 16, message: '请输入8-16位的密码', trigger: 'blur' },
    { validator: validateConfirm, trigger: 'blur' },
  ],
})

// 提交表单进行注册
const handleSubmit = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    // console.log(valid)
    if (valid) {
      handleRegister()
      console.log('submit')
    } else {
      console.log('error submit')
      return false
    }
  })
}
</script>

<style scoped lang="scss">
.register-container {
  @apply w-[600px] h-[500px] flex justify-center bg-slate-50 rounded-lg overflow-hidden shadow-md opacity-90;
  .register {
    @apply flex flex-wrap content-center justify-center rounded-l-md bg-slate-50;
    .registerForm {
      @apply w-[360px] flex  flex-col px-5 justify-center;
    }
  }
}
</style>
