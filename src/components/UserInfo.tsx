import type { User } from '../types'

type UserInfoProps = {
  user: User
}

export function UserInfo({ user }: UserInfoProps) {
  return (
    <section className="card">
      <h2>Профиль</h2>
      <dl>
        <dt>Имя</dt>
        <dd>{user.name}</dd>
        <dt>Электронная почта</dt>
        <dd>{user.email}</dd>
      </dl>
    </section>
  )
}
