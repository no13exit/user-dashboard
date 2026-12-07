import type { Subscription } from '../types'

type SubscriptionInfoProps = {
  subscription: Subscription
}

export function SubscriptionInfo({ subscription }: SubscriptionInfoProps) {
  const expiresAt = new Date(subscription.expiresAt)
  const expiryDate = expiresAt.toLocaleDateString('ru-RU', {
    timeZone: 'UTC',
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
    </section>
  )
}
