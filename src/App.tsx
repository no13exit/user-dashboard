import { DeviceList } from './components/DeviceList'
import { SubscriptionInfo } from './components/SubscriptionInfo'
import { UserInfo } from './components/UserInfo'
import { initialDevices, subscription, user } from './data'

function App() {
  return (
    <main>
      <h1>Мой личный кабинет</h1>
      <div className="profile-grid">
        <UserInfo user={user} />
        <SubscriptionInfo subscription={subscription} />
      </div>
      <DeviceList devices={initialDevices} />
    </main>
  )
}

export default App
