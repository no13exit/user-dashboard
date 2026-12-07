import type { Device, Subscription, User } from '../types'

export const user: User = {
  name: 'Алексей Иванов',
  email: 'alexey@example.com',
}

export const subscription: Subscription = {
  isActive: true,
  expiresAt: '2026-12-31',
}

export const initialDevices: Device[] = [
  { id: 'device-1', name: 'Домашний ноутбук', type: 'Ноутбук' },
  { id: 'device-2', name: 'Мой телефон', type: 'Смартфон' },
]
