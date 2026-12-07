import type { Subscription } from '../types'

type SubscriptionInfoProps = {
  subscription: Subscription
}

export function SubscriptionInfo({ subscription }: SubscriptionInfoProps) {
  const expiryDate = new Date(subscription.expiresAt).toLocaleDateString('ru-RU', {
    timeZone: 'UTC',
  })

  return (
    <section className="card">
      <h2>Подписка</h2>
      <p className={subscription.isActive ? 'status status-active' : 'status'}>
        {subscription.isActive ? 'Активна' : 'Неактивна'}
      </p>
      <p>
        Дата окончания: <time dateTime={subscription.expiresAt}>{expiryDate}</time>
      </p>
    </section>
  )
}
