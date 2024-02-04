import { defineStore, createPinia } from 'pinia'
export const useMarkdown = defineStore('markdown', {
  persist: {
    enabled: true,
    strategies: [
      {
        key: 'markdown',
        storage: localStorage,
      },
    ],
  },
  state: () => ({
    // md预览主题列表
    perviewThemeList: ['default', 'github', 'vuepress', 'mk-cute', 'smart-blue', 'cyanosis'],
    // md代码主题列表
    codeThemeList: ['atom', 'a11y', 'github', 'gradient', 'kimbie', 'paraiso', 'qtcreator', 'stackoverflow'],
    // md预览主题
    previewTheme: 'default',
    // md代码主题
    codeTheme: 'atom',
  }),
})
export default useMarkdown
