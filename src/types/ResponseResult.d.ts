interface ResponseResult<T, M = {}> {
  code: number
  message?: string
  meta?: M
  data: T
}
