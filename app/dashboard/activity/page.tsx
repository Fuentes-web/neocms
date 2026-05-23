import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import { Activity } from 'lucide-react'

export default async function ActivityPage() {
  const supabase = await createClient()
  const { data: logs } = await supabase
    .from('activity_log')
    .select('*, profiles(full_name)')
    .order('created_at', { ascending: false })
    .limit(50)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Registro de actividad</h1>
        <p className="text-gray-500 text-sm mt-1">Últimas acciones en el sistema</p>
      </div>

      <div className="card overflow-hidden">
        {logs?.length ? (
          <div className="divide-y divide-gray-50">
            {logs.map(log => (
              <div key={log.id} className="px-6 py-3 flex items-center gap-4">
                <div className="w-8 h-8 bg-indigo-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{(log as any).profiles?.full_name || 'Sistema'}</span>
                    {' '}{log.action}
                    {log.entity_type && <span className="text-gray-500"> en {log.entity_type}</span>}
                  </p>
                </div>
                <span className="text-xs text-gray-400">{formatDate(log.created_at)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-gray-400 text-sm">
            No hay actividad registrada aún.
          </div>
        )}
      </div>
    </div>
  )
}