import type { Device } from '../types'
import { DeviceCard } from './DeviceCard'

type DeviceListProps = {
  devices: Device[]
  onDeleteDevice: (id: string) => void
}

export function DeviceList({ devices, onDeleteDevice }: DeviceListProps) {
  return (
    <section className="devices">
      <h2>Мои устройства</h2>
      <p>Всего устройств: {devices.length}</p>
      {devices.length === 0 ? (
        <p>У вас пока нет добавленных устройств.</p>
      ) : (
        <ul className="device-list">
          {devices.map((device) => (
            <li key={device.id}>
              <DeviceCard device={device} onDeleteDevice={onDeleteDevice} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
