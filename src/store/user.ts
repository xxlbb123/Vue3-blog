import { User } from '@/apis/userApi'
import { defineStore } from 'pinia'
export const userStore = defineStore('user', {
  persist: {
    enabled: true, //是否开启持久化
    strategies: [
      {
        key: 'userInfo', //持久化存储的键名
        storage: localStorage, //持久化存储的方式
      },
    ],
  },
  state: () => ({
    userInfo: {} as null | User,
    infoFlag: false,
  }),
  actions: {
    // 设置用户信息
    setUserInfo(userInfo: User) {
      this.userInfo = userInfo
      this.infoFlag = true
    },
    // 清除存储的用户信息
    clearUserInfo() {
      this.userInfo = {} as any
      this.infoFlag = false
    },
  },
  getters: {
    getUserInfo(): User | '' {
      return this.infoFlag ? this.userInfo : ''
    },
    getFlat(): any {
      return this.infoFlag
    },
  },
})
