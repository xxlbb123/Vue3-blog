// 随机字体颜色函数
const radnomFontColor = () => {
  return `rgb(${Math.random() * 180 + 30},${Math.random() * 180 + 30},${Math.random() * 180 + 30})`
}
// 随机字体大小控制
const randomFontSize = () => {
  return Math.random() * 1.5 + 0.8
}

// 处理时间
const processTime = (time: string) => {
  const year = time.split('-')[0].slice(-2) + '年'
  console.log(year)
  const month = time.split('-')[1] + '月' + time.split('-')[2] + '日'
  console.log(month)
  return year + month
}
export { radnomFontColor, randomFontSize, processTime }
