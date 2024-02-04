import { h, ref } from 'vue'
import { getUser, login, register } from '../apis/userApi'
import utils from '../utils/request'
import storage from '../utils/storage'
import { http } from '@/plugin/Axios'
import { userStore } from '../store/user'
import { ElNotification } from 'element-plus'
import router from '@/router'
const user = userStore()
// const router = useRouter()
export default () => {
  //  登录的表单
  let loginForm = ref({
    username: 'xxlbb',
    password: 'abc123456',
  })
  // 注册的表单
  let registerForm = ref({
    username: 'xxlbb',
    password: 'abc123456',
    confirmPassword: 'abc123456',
  })
  // 用户权限
  let userRole = ref()
  // 验证密码格式是否规范
  const validatePassword = (rule: any, value: any, callback: any) => {
    let regx = /^(?=.*[a-zA-Z])(?=.*\d).{8,16}$/
    if (!regx.test(value)) {
      callback(new Error('输入的密码必须包含字母和数字'))
    }
    return callback()
  }
  // 验证两次输入密码是否一样
  const validateConfirm = (rule: any, value: any, callback: any) => {
    if (registerForm.value.password !== value) {
      callback('两次输入的密码不一致')
      return false
    }
    return callback()
  }
  // 用户登录
  const handleLogin = utils.request(async () => {
    try {
      const res = await login(loginForm.value)
      // console.log(res, 'login')
      if (res.code === 200) {
        const { username, avatar, access_token, refresh_token } = res.data
        storage.setItem('access_token', access_token)
        storage.setItem('refresh_token', refresh_token)
        // 保存用户信息
        user.setUserInfo({ username, avatar })
        router.push({ name: 'home.page' })
        ElNotification({
          title: '成功提示',
          type: 'success',
          message: h('div', { style: 'color: #96cd81; font-weight: 600;' }, res.message),
          offset: 70,
          customClass: 'Notification',
          duration: 3000,
        })
      } else {
        ElNotification({
          title: '错误提示',
          type: 'error',
          message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
          offset: 70,
          customClass: 'Notification',
          duration: 3000,
        })
        return false
      }
      // 将token进行持久化存储
    } catch (error) {
      console.log(error)
    }
  })
  // 用户注册
  const handleRegister = utils.request(async () => {
    const res = await register(registerForm.value)
    if (res.code === 200) {
      router.push({ name: 'auth.login' })
      ElNotification({
        title: '成功提示',
        type: 'success',
        message: h('div', { style: 'color: #96cd81; font-weight: 600;' }, res.message),
        offset: 70,
        customClass: 'Notification',
        duration: 3000,
      })
    } else {
      ElNotification({
        title: '失败提示',
        type: 'error',
        message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
        offset: 70,
        customClass: 'Notification',
        duration: 3000,
      })
    }
  })
  // 退出登录
  const handleLogout = () => {
    user.clearUserInfo()
    storage.removeItem('access_token')
    storage.removeItem('refresh_token')
    // 更新用户权限
    userRole.value = null
    // 退出登录之后跳转到home页面
    router.push({ name: 'home.page' })
  }
  // 获取用户信息
  const getUserInfo = async () => {
    const res = await getUser()
    if ((res.code = 200)) {
      console.log(res.data, 'res.data')
      const { username, avatar, role } = res.data
      user.setUserInfo({ username, avatar, role })
      userRole.value = role
    } else {
      ElNotification({
        title: '失败提示',
        offset: 70,
        type: 'error',
        message: h('div', { style: 'color: #f56c6c; font-weight: 600;' }, res.message),
      })
      // 此时需要清空用户信息，并且使其重新登录
      storage.clearAll()
      router.push({ name: 'auth.login' })
    }
  }
  return {
    validateConfirm,
    validatePassword,
    handleLogin,
    handleRegister,
    handleLogout,
    getUserInfo,
    loginForm,
    registerForm,
    userRole,
  }
}
