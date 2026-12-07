import { useState } from 'react'
import type { SubmitEvent } from 'react'
import type { Device } from '../types'

type DeviceCardProps = {
  device: Device
  onDeleteDevice: (id: string) => void
  onRenameDevice: (id: string, name: string) => void
}

export function DeviceCard({ device, onDeleteDevice, onRenameDevice }: DeviceCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(device.name)
  const [error, setError] = useState('')
  const inputId = `device-name-${device.id}`
  const errorId = `device-name-error-${device.id}`

  function startEditing() {
    setName(device.name)
    setError('')
    setIsEditing(true)
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setError('Введите название устройства.')
      return
    }
    onRenameDevice(device.id, trimmedName)
    setIsEditing(false)
    setError('')
  }

  return (
    <article className="card">
      <h3>{device.name}</h3>
      <p>Тип: {device.type}</p>
      {isEditing ? (
        <form className="device-form" onSubmit={handleSubmit}>
          <label htmlFor={inputId}>Новое название устройства</label>
          <input
            id={inputId}
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
          {error && <p id={errorId} className="form-error" role="alert">{error}</p>}
          <div className="device-actions">
            <button type="submit">Сохранить</button>
            <button type="button" onClick={() => setIsEditing(false)}>Отмена</button>
          </div>
        </form>
      ) : (
        <div className="device-actions">
          <button type="button" onClick={startEditing} aria-label={`Переименовать ${device.name}`}>
            Переименовать
          </button>
          <button type="button" onClick={() => onDeleteDevice(device.id)} aria-label={`Удалить ${device.name}`}>
            Удалить
          </button>
        </div>
      )}
    </article>
  )
}
