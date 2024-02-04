import _ from 'lodash'

export const parseEnv = (env: Record<string, any>): envConfig => {
  const envs = _.cloneDeep(env)
  Object.entries(envs).forEach(([key, value]) => {
    if (value === 'false' || value === 'true') {
      envs[key] = value === 'true' ? true : false
    } else if (value === 'null') envs[key] = null
    else if (value == 'undefined') envs[key] = undefined
  })
  return envs as envConfig
}
