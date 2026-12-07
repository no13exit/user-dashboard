import { useState } from 'react'
import type { Device } from '../types'
import { DeviceCard } from './DeviceCard'

type DeviceListProps = {
  devices: Device[]
  onDeleteDevice: (id: string) => void
  onRenameDevice: (id: string, name: string) => void
}

export function DeviceList({ devices, onDeleteDevice, onRenameDevice }: DeviceListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredDevices = devices.filter((device) => (
    device.name.toLowerCase().includes(normalizedQuery)
  ))

  return (
    <section className="devices">
      <h2>Мои устройства</h2>
      <label htmlFor="device-search">Поиск по названию</label>
      <input
        id="device-search"
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      <p>Всего устройств: {devices.length}</p>
      {normalizedQuery && <p role="status">Найдено устройств: {filteredDevices.length}</p>}
      {devices.length === 0 ? (
        <p>У вас пока нет добавленных устройств.</p>
      ) : filteredDevices.length === 0 ? (
        <p>По вашему запросу устройства не найдены.</p>
      ) : (
        <ul className="device-list">
          {filteredDevices.map((device) => (
            <li key={device.id}>
              <DeviceCard device={device} onDeleteDevice={onDeleteDevice} onRenameDevice={onRenameDevice} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
