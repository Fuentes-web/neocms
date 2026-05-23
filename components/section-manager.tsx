'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Plus, Trash2, GripVertical, Eye, EyeOff } from 'lucide-react'
import type { Section, SectionType } from '@/lib/types'

const SECTION_TYPES: { value: SectionType; label: string }[] = [
  { value: 'hero', label: 'Hero' },
  { value: 'content', label: 'Contenido' },
  { value: 'gallery', label: 'Galería' },
  { value: 'cta', label: 'Llamada a acción' },
  { value: 'features', label: 'Características' },
  { value: 'testimonials', label: 'Testimonios' },
  { value: 'custom', label: 'Personalizado' },
]

interface Props { pageId: string; initialSections: Section[] }

export default function SectionManager({ pageId, initialSections }: Props) {
  const [sections, setSections] = useState(initialSections)
  const [adding, setAdding] = useState(false)
  const [newSection, setNewSection] = useState({ name: '', type: 'content' as SectionType })
  const supabase = createClient()
  const router = useRouter()

  async function addSection() {
    const { data } = await supabase.from('sections').insert({
      page_id: pageId,
      name: newSection.name,
      type: newSection.type,
      order_index: sections.length,
      content: {},
    }).select().single()
    if (data) {
      setSections(prev => [...prev, data])
      setAdding(false)
      setNewSection({ name: '', type: 'content' })
    }
  }

  async function toggleSection(id: string, is_active: boolean) {
    await supabase.from('sections').update({ is_active: !is_active }).eq('id', id)
    setSections(prev => prev.map(s => s.id === id ? { ...s, is_active: !is_active } : s))
  }

  async function deleteSection(id: string) {
    if (!confirm('¿Eliminar esta sección?')) return
    await supabase.from('sections').delete().eq('id', id)
    setSections(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="card">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">Secciones</h2>
        <button onClick={() => setAdding(true)} className="btn-primary text-xs px-3 py-1.5">
          <Plus className="w-3 h-3" /> Agregar sección
        </button>
      </div>

      {adding && (
        <div className="px-6 py-4 bg-indigo-50 border-b border-indigo-100">
          <p className="text-sm font-medium text-indigo-900 mb-3">Nueva sección</p>
          <div className="flex gap-3">
            <input className="input flex-1" placeholder="Nombre de la sección"
              value={newSection.name} onChange={e => setNewSection(p => ({ ...p, name: e.target.value }))} />
            <select className="input w-40" value={newSection.type}
              onChange={e => setNewSection(p => ({ ...p, type: e.target.value as SectionType }))}>
              {SECTION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={addSection} disabled={!newSection.name} className="btn-primary text-xs">Crear</button>
            <button onClick={() => setAdding(false)} className="btn-secondary text-xs">Cancelar</button>
          </div>
        </div>
      )}

      <div className="divide-y divide-gray-50">
        {sections.map(section => (
          <div key={section.id} className="px-6 py-3 flex items-center gap-3 hover:bg-gray-50/50">
            <GripVertical className="w-4 h-4 text-gray-300 flex-shrink-0 cursor-grab" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{section.name}</p>
              <p className="text-xs text-gray-400 capitalize">{SECTION_TYPES.find(t => t.value === section.type)?.label}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${section.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
              {section.is_active ? 'Activo' : 'Oculto'}
            </span>
            <button onClick={() => toggleSection(section.id, section.is_active)}
              className="p-1.5 rounded hover:bg-gray-100 text-gray-400">
              {section.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button onClick={() => deleteSection(section.id)}
              className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {!sections.length && (
          <div className="px-6 py-10 text-center text-gray-400 text-sm">
            No hay secciones. Agrega la primera.
          </div>
        )}
      </div>
    </div>
  )
}