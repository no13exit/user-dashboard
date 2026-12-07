import { useState } from 'react'
import type { SubmitEvent } from 'react'

type DeviceFormProps = {
  onAddDevice: (name: string, type: string) => void
}

export function DeviceForm({ onAddDevice }: DeviceFormProps) {
  const [name, setName] = useState('')
  const [type, setType] = useState('Ноутбук')
  const [error, setError] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setError('Введите название устройства.')
      return
    }
    onAddDevice(trimmedName, type)
    setName('')
    setType('Ноутбук')
    setError('')
  }

  return (
    <section className="device-form-section card">
      <h2>Добавить устройство</h2>
      <form className="device-form" onSubmit={handleSubmit}>
        <label htmlFor="device-name">Название устройства</label>
        <input
          id="device-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'device-name-error' : undefined}
        />
        {error && <p id="device-name-error" className="form-error" role="alert">{error}</p>}
        <label htmlFor="device-type">Тип устройства</label>
        <select id="device-type" value={type} onChange={(event) => setType(event.target.value)}>
          <option>Ноутбук</option>
          <option>Смартфон</option>
          <option>Планшет</option>
          <option>Компьютер</option>
          <option>Другое</option>
        </select>
        <button type="submit">Добавить устройство</button>
      </form>
    </section>
  )
}
