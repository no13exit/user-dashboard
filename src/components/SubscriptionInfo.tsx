import { useEffect, useState } from 'react'
import type { Subscription } from '../types'
import { getSettings } from '../settings'
import type { DateLocale } from '../settings'

type SubscriptionInfoProps = {
  subscription: Subscription
}

const { dateLocale: defaultDateLocale, dateLocaleStorageKey } = getSettings()

function loadDateLocale(): DateLocale {
  try {
    const storedLocale = localStorage.getItem(dateLocaleStorageKey)
    if (storedLocale === 'ru-RU' || storedLocale === 'en-US') {
      return storedLocale
    }
  } catch {
    return defaultDateLocale
  }
  return defaultDateLocale
}

export function SubscriptionInfo({ subscription }: SubscriptionInfoProps) {
  const [dateLocale, setDateLocale] = useState<DateLocale>(loadDateLocale)

  useEffect(() => {
    try {
      localStorage.setItem(dateLocaleStorageKey, dateLocale)
    } catch {
      console.warn('Не удалось сохранить формат даты. После перезагрузки выбор может сброситься.')
    }
  }, [dateLocale])
  const expiresAt = new Date(subscription.expiresAt)
  const expiryDate = expiresAt.toLocaleDateString(dateLocale, {
    timeZone: 'UTC',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

  const today = new Date()
  // Compare calendar dates without daylight-saving time affecting the day length.
  const todayTimestamp = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const expiryTimestamp = Date.UTC(expiresAt.getUTCFullYear(), expiresAt.getUTCMonth(), expiresAt.getUTCDate())
  const daysRemaining = Math.round((expiryTimestamp - todayTimestamp) / (24 * 60 * 60 * 1000))

  let expiryMessage: string
  if (!Number.isFinite(daysRemaining)) {
    expiryMessage = 'Не удалось определить срок подписки.'
  } else if (daysRemaining < 0) {
    expiryMessage = 'Срок подписки истёк.'
  } else if (daysRemaining === 0) {
    expiryMessage = 'Срок подписки истекает сегодня.'
  } else {
    expiryMessage = `Дней до окончания: ${daysRemaining}`
  }

  return (
    <section className="card">
      <h2>Подписка</h2>
      <p className={subscription.isActive ? 'status status-active' : 'status'}>
        {subscription.isActive ? 'Активна' : 'Неактивна'}
      </p>
      <p>
        Дата окончания: <time dateTime={subscription.expiresAt}>{expiryDate}</time>
      </p>
      <p>{expiryMessage}</p>
      <button
        type="button"
        onClick={() => setDateLocale((currentLocale) => currentLocale === 'ru-RU' ? 'en-US' : 'ru-RU')}
      >
        {dateLocale === 'ru-RU' ? 'Формат даты: ММ/ДД/ГГГГ' : 'Формат даты: ДД.ММ.ГГГГ'}
      </button>
    </section>
  )
}
