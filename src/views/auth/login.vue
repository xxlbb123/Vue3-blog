<template>
  <div class="login-box">
    <div class="login-container">
      <div class="login">
        <!-- Login form -->
        <div class="loginForm">
          <!-- Heading -->
          <h1 class="text-2xl font-semibold">欢迎回来</h1>
          <small class="text-gray-400">欢迎回来，请输入你的信息</small>
          <!-- Form -->
          <el-form class="mt-4" :model="loginForm" :rules="rules" ref="formRef">
            <div class="mb-3">
              <label class="mb-2 block text-xs font-semibold">用户名</label>
              <el-form-item prop="username">
                <el-input v-model="loginForm.username" placeholder="请输入用户名"></el-input>
              </el-form-item>
            </div>

            <div class="mb-3">
              <label class="mb-2 block text-xs font-semibold">密码</label>
              <el-form-item prop="password">
                <el-input
                  v-model="loginForm.password"
                  type="password"
                  show-password
                  placeholder="请输入8-16位由字母和数字组成的密码"></el-input>
              </el-form-item>
            </div>

            <div class="mb-3">
              <el-form-item>
                <el-button type="primary" class="w-full" color="#7e22ce" @click="handleSubmit(formRef)">
                  登录
                </el-button>
              </el-form-item>
            </div>
          </el-form>
          <!-- Footer -->
          <div class="text-center">
            <span class="text-sm text-gray-400 font-semibold">还没有账户？</span>
            <router-link :to="{ name: 'auth.register' }" class="text-sm font-semibold text-purple-700"
              >注册
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useAuth from '@/hook/useAuth'
import { ref } from 'vue'
// const router = useRouter()
import type { FormInstance, FormRules } from 'element-plus'
const formRef = ref<FormInstance>()

const { loginForm, validatePassword, handleLogin } = useAuth()
const rules = ref<FormRules<typeof loginForm.value>>({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, max: 16, message: '请输入8-16位的密码', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' },
  ],
})
// 提交表单
const handleSubmit = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  else {
    formEl.validate((valid) => {
      if (valid) {
        handleLogin()
      } else {
        console.log('error submit')
        return false
      }
    })
  }
}
</script>

<style scoped lang="scss">
.login-box {
  @apply w-screen h-screen flex justify-center items-center;

  .login-container {
    @apply w-[600px] h-[500px] bg-slate-50 opacity-90  flex justify-center rounded-lg max-md:mx-3 overflow-hidden  md:absolute;
    .login {
      @apply flex flex-wrap content-center justify-center rounded-l-md bg-slate-50;
    }
    .loginForm {
      @apply w-[360px] flex  flex-col px-5 justify-center;
    }
  }
}
</style>
