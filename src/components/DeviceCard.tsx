import type { Device } from '../types'

type DeviceCardProps = {
  device: Device
}

export function DeviceCard({ device }: DeviceCardProps) {
  return (
    <article className="card">
      <h3>{device.name}</h3>
      <p>Тип: {device.type}</p>
    </article>
  )
}
