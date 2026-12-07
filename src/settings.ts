export type DateLocale = 'ru-RU' | 'en-US'

type Settings = {
  readonly devicesStorageKey: string
  readonly dateLocale: DateLocale
  readonly dateLocaleStorageKey: string
}

// The closure keeps the single settings object private between calls.
export const getSettings = (() => {
  let instance: Settings | undefined

  return function getSettings(): Settings {
    if (instance === undefined) {
      instance = Object.freeze({
        devicesStorageKey: 'user-dashboard-devices',
        dateLocale: 'ru-RU',
        dateLocaleStorageKey: 'user-dashboard-date-locale',
      })
    }
    return instance
  }
})()
