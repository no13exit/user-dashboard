import { useEffect, useState } from 'react'
import { DeviceForm } from './components/DeviceForm'
import { DeviceList } from './components/DeviceList'
import { SubscriptionInfo } from './components/SubscriptionInfo'
import { UserInfo } from './components/UserInfo'
import { initialDevices, subscription, user } from './data'
import type { Device } from './types'
import { getSettings } from './settings'

const { devicesStorageKey } = getSettings()

function loadDevices(): Device[] {
  try {
    const storedDevices = localStorage.getItem(devicesStorageKey)
    if (storedDevices === null) return initialDevices

    const parsedDevices: unknown = JSON.parse(storedDevices)
    if (!Array.isArray(parsedDevices)) return initialDevices

    const devices: Device[] = []
    for (const item of parsedDevices) {
      if (
        typeof item !== 'object' || item === null ||
        typeof item.id !== 'string' || !item.id.trim() ||
        typeof item.name !== 'string' || !item.name.trim() ||
        typeof item.type !== 'string' || !item.type.trim() ||
        devices.some((device) => device.id === item.id)
      ) {
        return initialDevices
      }
      devices.push({ id: item.id, name: item.name.trim(), type: item.type.trim() })
    }
    return devices
  } catch {
    return initialDevices
  }
}

function App() {
  const [devices, setDevices] = useState<Device[]>(loadDevices)

  useEffect(() => {
    try {
      localStorage.setItem(devicesStorageKey, JSON.stringify(devices))
    } catch {
      console.warn('Не удалось сохранить устройства. После перезагрузки изменения могут потеряться.')
    }
  }, [devices])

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
