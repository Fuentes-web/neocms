'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { slugify } from '@/lib/utils'
import type { Page } from '@/lib/types'

interface Props { page?: Page; userId: string }

export default function PageForm({ page, userId }: Props) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: page?.title ?? '',
    slug: page?.slug ?? '',
    meta_title: page?.meta_title ?? '',
    meta_description: page?.meta_description ?? '',
    status: page?.status ?? 'draft',
  })

  function handleTitleChange(title: string) {
    setForm(prev => ({ ...prev, title, slug: page ? prev.slug : slugify(title) }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    if (page) {
      await supabase.from('pages').update({ ...form, updated_at: new Date().toISOString() }).eq('id', page.id)
    } else {
      await supabase.from('pages').insert({ ...form, author_id: userId, content: {} })
    }
    router.push('/dashboard/pages')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-gray-900">Información de la página</h2>
        <div>
          <label className="label">Título *</label>
          <input className="input" value={form.title} required
            onChange={e => handleTitleChange(e.target.value)} placeholder="Mi página" />
        </div>
        <div>
          <label className="label">Slug (URL)</label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">/</span>
            <input className="input" value={form.slug}
              onChange={e => setForm(p => ({ ...p, slug: e.target.value }))}
              placeholder="mi-pagina" required />
          </div>
        </div>
        <div>
          <label className="label">Estado</label>
          <select className="input" value={form.status}
            onChange={e => setForm(p => ({ ...p, status: e.target.value as any }))}>
            <option value="draft">Borrador</option>
            <option value="published">Publicado</option>
            <option value="archived">Archivado</option>
          </select>
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-gray-900">SEO</h2>
        <div>
          <label className="label">Meta título</label>
          <input className="input" value={form.meta_title}
            onChange={e => setForm(p => ({ ...p, meta_title: e.target.value }))}
            placeholder="Título para buscadores" />
        </div>
        <div>
          <label className="label">Meta descripción</label>
          <textarea className="input resize-none" rows={3} value={form.meta_description}
            onChange={e => setForm(p => ({ ...p, meta_description: e.target.value }))}
            placeholder="Descripción para buscadores (máx 160 caracteres)" maxLength={160} />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => router.back()} className="btn-secondary">
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Guardando...' : page ? 'Actualizar página' : 'Crear página'}
        </button>
      </div>
    </form>
  )
}