import * as v from 'valibot'

export const useValibotConfig = function (options: v.GlobalConfig) {
  let actions: () => void = () => undefined

  const setup = (func: () => void): void => {
    actions = func
    init()
  }

  const globalConfig = () => {
    v.setGlobalConfig(options)
  }

  const init = () => {
    actions()
    globalConfig()
  }

  return { setup }
}
