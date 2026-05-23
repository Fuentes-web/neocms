'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface Props { initialSettings: Record<string, unknown> }

export default function SettingsForm({ initialSettings }: Props) {
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    site_name: (initialSettings.site_name as string) ?? '',
    site_description: (initialSettings.site_description as string) ?? '',
    social_links: (initialSettings.social_links as Record<string, string>) ?? {},
  })
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await Promise.all([
      supabase.from('site_settings').update({ value: form.site_name }).eq('key', 'site_name'),
      supabase.from('site_settings').update({ value: form.site_description }).eq('key', 'site_description'),
      supabase.from('site_settings').update({ value: form.social_links }).eq('key', 'social_links'),
    ])
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-gray-900">Información general</h2>
        <div>
          <label className="label">Nombre del sitio</label>
          <input className="input" value={form.site_name}
            onChange={e => setForm(p => ({ ...p, site_name: e.target.value }))} />
        </div>
        <div>
          <label className="label">Descripción del sitio</label>
          <textarea className="input resize-none" rows={3} value={form.site_description}
            onChange={e => setForm(p => ({ ...p, site_description: e.target.value }))} />
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-gray-900">Redes sociales</h2>
        {['twitter', 'instagram', 'facebook', 'linkedin'].map(network => (
          <div key={network}>
            <label className="label capitalize">{network}</label>
            <input className="input" placeholder={`https://${network}.com/tu_perfil`}
              value={form.social_links[network] ?? ''}
              onChange={e => setForm(p => ({
                ...p, social_links: { ...p.social_links, [network]: e.target.value }
              }))} />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Guardando...' : 'Guardar configuración'}
        </button>
        {saved && <span className="text-sm text-green-600 font-medium">¡Guardado exitosamente!</span>}
      </div>
    </form>
  )
}