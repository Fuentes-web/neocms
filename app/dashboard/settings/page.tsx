import { createClient } from '@/lib/supabase/server'
import SettingsForm from './form'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('*')

  const settingsMap: Record<string, unknown> = {}
  settings?.forEach(s => { settingsMap[s.key] = s.value })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Configuración del sitio</h1>
        <p className="text-gray-500 text-sm mt-1">Ajustes globales del CMS</p>
      </div>
      <SettingsForm initialSettings={settingsMap} />
    </div>
  )
}