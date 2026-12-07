import type { Device } from '../types'

type DeviceCardProps = {
  device: Device
  onDeleteDevice: (id: string) => void
}

export function DeviceCard({ device, onDeleteDevice }: DeviceCardProps) {
  return (
    <article className="card">
      <h3>{device.name}</h3>
      <p>Тип: {device.type}</p>
      <button type="button" onClick={() => onDeleteDevice(device.id)} aria-label={`Удалить ${device.name}`}>
        Удалить
      </button>
    </article>
  )
}
