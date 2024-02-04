interface localStorageItem<T> {
  value: T
  expired?: number | null
}

export default {
  setItem<T>(key: string, value: T, expired?: number) {
    const item: localStorageItem<T> = {
      value,
      expired: expired ? new Date().getTime() + expired * 1000 : null, //过期时间
    }
    localStorage.setItem(key, JSON.stringify(item))
  },
  getItem<T>(key: string): T | null {
    const item = localStorage.getItem(key) //获取存储的字符串
    // console.log(item, 'item')
    if (item) {
      const data: localStorageItem<T> = JSON.parse(item)
      // console.log(data, 'data')
      //  如果没有过期时间或者还没有过期
      if (!data.expired || data.expired > new Date().getTime()) {
        return data.value
      } else {
        // 否则如果已经过期，则删除该项
        localStorage.removeItem(key)
        return null
      }
    }
    // 没找到item则返回null
    return null
  },
  removeItem(key: string) {
    localStorage.removeItem(key)
  },
  clearAll() {
    localStorage.clear()
  },
}
