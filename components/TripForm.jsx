'use client'

import { useState } from 'react'
import { UploadButton } from '@uploadthing/react'
import '@uploadthing/react/styles.css'

export default function TripForm() {
  const [form, setForm] = useState({
    city: '',
    country: '',
    date: '',
    photo: '',
    description: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await fetch('/api/trips', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()

    if (res.ok) {
      alert('Поездка успешно добавлена')
      setForm({ city: '', country: '', date: '', photo: '', description: '' })
      window.location.reload()
    } else {
      alert('Ошибка: ' + data.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 border rounded">
      <input
        type="text"
        placeholder="Город"
        required
        value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
        className="p-2 border rounded"
      />

      <input
        type="text"
        placeholder="Страна"
        value={form.country}
        onChange={(e) => setForm({ ...form, country: e.target.value })}
        className="p-2 border rounded"
      />

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="p-2 border rounded"
      />

      <textarea
        placeholder="Описание поездки"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="p-2 border rounded h-24"
      />

      <UploadButton
        endpoint="tripImageUploader"
        onClientUploadComplete={(res) => {
          if (res && res[0]?.url) {
            setForm({ ...form, photo: res[0].url })
            alert('Фото загружено')
          }
        }}
        onUploadError={(error) => {
          alert('Ошибка загрузки: ' + error.message)
        }}
      />

      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Сохранить поездку
      </button>
    </form>
  )
}
