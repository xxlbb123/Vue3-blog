import { User, getUser } from '@/apis/userApi'
import { userStore } from '@/store/user'
import storage from '@/utils/storage'
import { RouteLocationNormalized, Router } from 'vue-router'
// const user = userStore()
class RouterGuard {
  private user: User | null
  private infoFlag: boolean
  private router: Router
  public run() {
    this.router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
      // 根据用户的权限来显示相应按钮
      await this.getUserInfoRole()
      if (to.name == 'auth.login') {
        // 判断是否登录，如果已经登录，跳转到首页
        if (this.getToken()) {
          return '/'
        }
      }
      // 判断是否有发表文章的权限
      return await this.IsHaveRoleEditor(to)
    })
  }
  constructor(router: Router) {
    this.router = router
  }
  // 判断是否有发表文章的权限
  private async IsHaveRoleEditor(to: RouteLocationNormalized) {
    // console.log(to, 'to')
    // console.log(this.user, 'user')
    // if (this.user?.username == null || !this.infoFlag) {
    //   return { name: '404' }
    // }
    // this.user = userInfo
    // this.infoFlag = infoFlag
    if (to.fullPath.includes('/editor')) {
      const access_token = storage.getItem('access_token')
      if (!access_token) {
        return { name: '404' }
      }
      const res = await getUser()
      // console.log(res, 'guard')
      if (res.data.role !== 1) {
        // console.log('sdad')
        return { name: '404' }
      }
    }
  }
  // 判断用户是否有相应权限从而显示一些按钮
  private async getUserInfoRole() {
    try {
      const { username, avatar, role } = (await getUser()).data
      const user = userStore()
      user.setUserInfo({ username, avatar, role })
    } catch (error) {}
  }
  getToken() {
    return storage.getItem('access_token')
  }
}
export default (router: Router) => {
  new RouterGuard(router).run()
}
