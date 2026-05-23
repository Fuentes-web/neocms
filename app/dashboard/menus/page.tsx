import { createClient } from '@/lib/supabase/server'
import MenuManager from './menu-manager'
import { Plus } from 'lucide-react'

export default async function MenusPage() {
  const supabase = await createClient()
  const { data: menus } = await supabase
    .from('menus').select('*, menu_items(*)').order('created_at')

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Menús de navegación</h1>
        <p className="text-gray-500 text-sm mt-1">Gestiona los menús de tu sitio</p>
      </div>
      <MenuManager initialMenus={menus ?? []} />
    </div>
  )
}