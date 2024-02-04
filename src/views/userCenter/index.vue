<template>
  <div class="user-box">
    <div class="user-header">
      <header-image pageTitle="个人中心" />
    </div>
    <div class="user-container">
      <div class="user-info">
        <el-form :model="userForm" :rules="userInfoRules" class="infoForm" ref="userRef">
          <el-form-item prop="username" label="用户名" class="username">
            <span v-if="preview" class="ml-16 name-message">{{ userForm.username }}</span>
            <el-input v-else type="text" v-model="userForm.username" class="" />
          </el-form-item>
          <el-form-item prop="avatar" label="头像" class="avatar">
            <Upload :preview="preview" v-model:file-list="userForm.avatarList" :limit="1" :width="120" :height="120" />
          </el-form-item>
        </el-form>
        <div class="footer">
          <button class="btn" v-if="preview" @click="handleEditor">编辑</button>
          <div v-else>
            <button class="btn" @click="preview = true">取消</button>
            <button class="btn" @click="handleSave(userRef)">保存</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { uploadImg } from '@/apis/uploadApi'
import { getUser, updateUser } from '@/apis/userApi'
import { userStore } from '@/store/user'
import { ElMessageBox, ElNotification, FormInstance, FormRules } from 'element-plus'
import { h, onMounted, ref } from 'vue'
const { userInfo, setUserInfo } = userStore()
const userRef = ref<FormInstance>()
// 预览状态
const preview = ref(true)
const userForm = ref({
  id: userInfo?.id,
  username: userInfo?.username,
  avatar: '',
  avatarList: [
    {
      url: 'https://s2.loli.net/2023/12/21/Tfgvm3bzqQcLnEl.png',
    },
  ],
})
// 校验是否上传了图像
const confirmAvatar = (rule, value, cb) => {
  if (!userForm.value.avatarList.length) {
    return cb('请上传图像')
  }
  cb()
}
const userInfoRules = ref<FormRules<typeof userForm.value>>({
  username: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  avatar: [{ required: true, validator: confirmAvatar, trigger: 'blur' }],
})
// 编辑个人基本信息
const handleEditor = () => {
  preview.value = false
}
// 保存用户信息
const handleSave = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      ElMessageBox.confirm('确定修改用户信息?', '提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
      }).then(async () => {
        // 先上传图片
        console.log(userForm.value.avatar[0], 'avatar')
        const img = await uploadImg(userForm.value.avatarList[0])
        console.log(img, 'img')
        if (img.code == 200) {
          const { url } = img.data
          userForm.value.avatar = url
        }
        const res = await updateUser(userForm.value)
        if (res.code == 200) {
          ElNotification({
            offset: 70,
            title: '提示',
            message: h('div', { style: 'color: #7ec050; font-weight: 600;' }, res.message),
          })
          // 更新表单数据
          userForm.value = res.data
          // 重新请求用户信息，并且更改store中存储的值
          await getCurrentUserInfo()
          preview.value = true
        } else {
          ElNotification({
            offset: 70,
            title: '错误提示',
            message: h('div', { style: 'color: #e47470' }, res.message),
          })
        }
      })
      preview.value = true
      console.log('submit')
    } else {
      console.log('error submit')
    }
  })
}
// 获取当前用户的信息
const getCurrentUserInfo = async () => {
  const res = await getUser()
  console.log(res, 'updateImg')
  if (res.code == 200) {
    const { avatar } = res.data
    setUserInfo(res.data)
    if (avatar) {
      userForm.value.avatarList = [
        {
          url: avatar,
        },
      ]
    }
  }
  Object.assign(userForm.value, res.data)
}
onMounted(async () => {
  await getCurrentUserInfo()
})
</script>

<style scoped lang="scss">
.user-box {
  @apply pb-6;
  .user-header {
  }
  .user-container {
    @apply max-w-2xl h-[350px] mx-auto mt-8 rounded-md;
    background-color: rgba(255, 255, 255, 0.8);
    .user-info {
      @apply w-full h-[80%] px-8 py-10;
      .infoForm {
        @apply w-full h-full;
        :deep(.el-form-item__label) {
          @apply text-lg text-orange-400 font-semibold;
        }
        .username {
          @apply flex items-center;
          .el-input {
            @apply w-[200px];
          }
          .name-message {
            @apply text-lg;
          }
        }
        .avatar {
          @apply flex items-center;
          .image {
            @apply w-[120px] rounded-full cursor-pointer;
          }
          // :deep(.el-upload) {
          //   @apply w-[120px] h-[120px];
          // }
        }
      }
    }
    .passwordForm {
      @apply w-[60%];
    }
    .footer {
      .btn {
        @apply bg-orange-600 px-4 py-2 rounded-md text-slate-50 mt-8 mx-3;
      }
    }
  }
}
</style>
