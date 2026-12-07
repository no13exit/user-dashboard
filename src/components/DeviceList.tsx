import type { Device } from '../types'
import { DeviceCard } from './DeviceCard'

type DeviceListProps = {
  devices: Device[]
}

export function DeviceList({ devices }: DeviceListProps) {
  return (
    <section className="devices">
      <h2>Мои устройства</h2>
      <p>Всего устройств: {devices.length}</p>
      <ul className="device-list">
        {devices.map((device) => (
          <li key={device.id}>
            <DeviceCard device={device} />
          </li>
        ))}
      </ul>
    </section>
  )
}
