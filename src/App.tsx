import { useState } from 'react'
import { DeviceForm } from './components/DeviceForm'
import { DeviceList } from './components/DeviceList'
import { SubscriptionInfo } from './components/SubscriptionInfo'
import { UserInfo } from './components/UserInfo'
import { initialDevices, subscription, user } from './data'
import type { Device } from './types'

function App() {
  const [devices, setDevices] = useState<Device[]>(initialDevices)

  function addDevice(name: string, type: string) {
    const device: Device = { id: crypto.randomUUID(), name, type }
    setDevices((currentDevices) => [...currentDevices, device])
  }

  function deleteDevice(id: string) {
    setDevices((currentDevices) => currentDevices.filter((device) => device.id !== id))
  }

  function renameDevice(id: string, name: string) {
    setDevices((currentDevices) => currentDevices.map((device) => (
      device.id === id ? { ...device, name } : device
    )))
  }

  return (
    <main>
      <h1>Мой личный кабинет</h1>
      <div className="profile-grid">
        <UserInfo user={user} />
        <SubscriptionInfo subscription={subscription} />
      </div>
      <DeviceForm onAddDevice={addDevice} />
      <DeviceList devices={devices} onDeleteDevice={deleteDevice} onRenameDevice={renameDevice} />
    </main>
  )
}

export default App
