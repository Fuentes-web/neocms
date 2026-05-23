import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, FileText } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import DeletePageButton from './delete-button'

export default async function PagesPage() {
  const supabase = await createClient()
  const { data: pages } = await supabase
    .from('pages')
    .select('*, profiles(full_name)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Páginas</h1>
          <p className="text-gray-500 text-sm mt-1">{pages?.length ?? 0} páginas en total</p>
        </div>
        <Link href="/dashboard/pages/new" className="btn-primary">
          <Plus className="w-4 h-4" />
          Nueva página
        </Link>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Autor</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
              <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {pages?.map(page => (
              <tr key={page.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-900">{page.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{page.slug}</code>
                </td>
                <td className="px-6 py-4">
                  <span className={`badge-${page.status}`}>
                    {page.status === 'draft' ? 'Borrador' : page.status === 'published' ? 'Publicado' : 'Archivado'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {(page as any).profiles?.full_name || 'Sin autor'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-400">{formatDate(page.created_at)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/dashboard/pages/${page.id}`}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                      Editar
                    </Link>
                    <DeletePageButton id={page.id} />
                  </div>
                </td>
              </tr>
            ))}
            {!pages?.length && (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-400 text-sm">
                No hay páginas. <Link href="/dashboard/pages/new" className="text-indigo-600 hover:underline">Crea la primera</Link>
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}