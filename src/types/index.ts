export type User = {
  name: string
  email: string
}

export type Subscription = {
  isActive: boolean
  expiresAt: string
}

export type Device = {
  id: string
  name: string
  type: string
}
