// 限制点击频率的函数
class Utils {
  request = (fn: (args: any) => Promise<any>) => {
    let isSend = false
    return (args?: any) => {
      if (isSend) return
      isSend = true
      return fn(args).finally(() => (isSend = false))
    }
  }
}
export default new Utils()
