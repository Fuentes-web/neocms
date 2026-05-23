import { createClient } from '@/lib/supabase/server'
import { FileText, Users, Image, Layout } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export default async function DashboardPage() {
  const supabase = await createClient()

  const [pages, users, resources, sections] = await Promise.all([
    supabase.from('pages').select('id, title, status, created_at').order('created_at', { ascending: false }).limit(5),
    supabase.from('profiles').select('count', { count: 'exact', head: true }),
    supabase.from('resources').select('count', { count: 'exact', head: true }),
    supabase.from('sections').select('count', { count: 'exact', head: true }),
  ])

  const stats = [
    { label: 'Páginas', value: pages.data?.length ?? 0, icon: FileText, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Usuarios', value: users.count ?? 0, icon: Users, color: 'bg-violet-50 text-violet-600' },
    { label: 'Recursos', value: resources.count ?? 0, icon: Image, color: 'bg-pink-50 text-pink-600' },
    { label: 'Secciones', value: sections.count ?? 0, icon: Layout, color: 'bg-amber-50 text-amber-600' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Resumen general del sistema</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Últimas páginas */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Últimas páginas</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {pages.data?.map(page => (
            <div key={page.id} className="px-6 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{page.title}</p>
                <p className="text-xs text-gray-400">{formatDate(page.created_at)}</p>
              </div>
              <span className={`badge-${page.status}`}>
                {page.status === 'draft' ? 'Borrador' : page.status === 'published' ? 'Publicado' : 'Archivado'}
              </span>
            </div>
          ))}
          {!pages.data?.length && (
            <div className="px-6 py-8 text-center text-gray-400 text-sm">No hay páginas aún</div>
          )}
        </div>
      </div>
    </div>
  )
}