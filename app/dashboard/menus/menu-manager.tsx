'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Plus, Trash2, ExternalLink } from 'lucide-react'
import type { Menu, MenuItem } from '@/lib/types'

export default function MenuManager({ initialMenus }: { initialMenus: Menu[] }) {
  const [menus, setMenus] = useState(initialMenus)
  const [newMenuForm, setNewMenuForm] = useState({ name: '', location: '' })
  const [addingMenu, setAddingMenu] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  async function createMenu() {
    const { data } = await supabase.from('menus').insert(newMenuForm).select().single()
    if (data) { setMenus(p => [...p, data]); setAddingMenu(false) }
  }

  async function deleteMenu(id: string) {
    if (!confirm('¿Eliminar este menú y todos sus items?')) return
    await supabase.from('menus').delete().eq('id', id)
    setMenus(p => p.filter(m => m.id !== id))
  }

  async function addMenuItem(menuId: string, label: string, url: string) {
    const menu = menus.find(m => m.id === menuId)
    const order_index = (menu?.menu_items?.length ?? 0)
    const { data } = await supabase.from('menu_items')
      .insert({ menu_id: menuId, label, url, order_index }).select().single()
    if (data) {
      setMenus(p => p.map(m => m.id === menuId
        ? { ...m, menu_items: [...(m.menu_items ?? []), data] } : m
      ))
    }
  }

  return (
    <div className="space-y-4">
      {menus.map(menu => (
        <MenuCard key={menu.id} menu={menu} onDelete={deleteMenu} onAddItem={addMenuItem} />
      ))}

      {addingMenu ? (
        <div className="card p-5 space-y-3">
          <p className="font-medium text-sm text-gray-900">Nuevo menú</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Nombre</label>
              <input className="input" placeholder="Menú principal"
                value={newMenuForm.name} onChange={e => setNewMenuForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div>
              <label className="label">Ubicación (identificador)</label>
              <input className="input" placeholder="header"
                value={newMenuForm.location} onChange={e => setNewMenuForm(p => ({ ...p, location: e.target.value }))} />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={createMenu} disabled={!newMenuForm.name || !newMenuForm.location} className="btn-primary text-xs">
              Crear menú
            </button>
            <button onClick={() => setAddingMenu(false)} className="btn-secondary text-xs">Cancelar</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setAddingMenu(true)} className="btn-secondary w-full justify-center py-3">
          <Plus className="w-4 h-4" /> Crear nuevo menú
        </button>
      )}
    </div>
  )
}

function MenuCard({ menu, onDelete, onAddItem }: {
  menu: Menu; onDelete: (id: string) => void; onAddItem: (menuId: string, label: string, url: string) => void
}) {
  const [addingItem, setAddingItem] = useState(false)
  const [item, setItem] = useState({ label: '', url: '' })

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
        <div>
          <p className="font-semibold text-gray-900 text-sm">{menu.name}</p>
          <code className="text-xs text-gray-400">{menu.location}</code>
        </div>
        <button onClick={() => onDelete(menu.id)} className="btn-danger text-xs px-2 py-1">
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
      <div className="divide-y divide-gray-50">
        {menu.menu_items?.map(item => (
          <div key={item.id} className="px-5 py-2.5 flex items-center gap-3 text-sm">
            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-medium text-gray-900">{item.label}</span>
            <span className="text-gray-400 text-xs">{item.url}</span>
          </div>
        ))}
      </div>
      {addingItem ? (
        <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex gap-2">
          <input className="input flex-1" placeholder="Etiqueta" value={item.label}
            onChange={e => setItem(p => ({ ...p, label: e.target.value }))} />
          <input className="input flex-1" placeholder="URL (/mi-pagina)" value={item.url}
            onChange={e => setItem(p => ({ ...p, url: e.target.value }))} />
          <button onClick={() => { onAddItem(menu.id, item.label, item.url); setAddingItem(false); setItem({ label: '', url: '' }) }}
            disabled={!item.label || !item.url} className="btn-primary text-xs px-3">
            Agregar
          </button>
        </div>
      ) : (
        <div className="px-5 py-2.5 border-t border-gray-100">
          <button onClick={() => setAddingItem(true)} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
            <Plus className="w-3 h-3" /> Agregar item
          </button>
        </div>
      )}
    </div>
  )
}