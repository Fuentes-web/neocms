import { createClient } from '@/lib/supabase/server'
import { formatDate, formatBytes } from '@/lib/utils'
import ResourceUpload from './upload'
import ResourceDelete from './delete'
import { Image as ImageIcon, FileText, File } from 'lucide-react'

export default async function ResourcesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: resources } = await supabase
    .from('resources').select('*').order('created_at', { ascending: false })

  function getIcon(mime: string | null) {
    if (!mime) return File
    if (mime.startsWith('image/')) return ImageIcon
    if (mime.includes('pdf') || mime.includes('text')) return FileText
    return File
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recursos</h1>
          <p className="text-gray-500 text-sm mt-1">{resources?.length ?? 0} archivos</p>
        </div>
        <ResourceUpload userId={user!.id} />
      </div>

      <div className="grid grid-cols-4 gap-4">
        {resources?.map(resource => {
          const Icon = getIcon(resource.mime_type)
          const isImage = resource.mime_type?.startsWith('image/')
          return (
            <div key={resource.id} className="card overflow-hidden group">
              <div className="h-36 bg-gray-100 flex items-center justify-center relative">
                {isImage && resource.url ? (
                  <img src={resource.url} alt={resource.alt_text ?? resource.name}
                    className="w-full h-full object-cover" />
                ) : (
                  <Icon className="w-10 h-10 text-gray-300" />
                )}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ResourceDelete id={resource.id} filePath={resource.file_path} />
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-gray-900 truncate">{resource.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {resource.file_size ? formatBytes(resource.file_size) : '—'} · {formatDate(resource.created_at)}
                </p>
                {resource.url && (
                  <button onClick={() => navigator.clipboard.writeText(resource.url!)}
                    className="text-xs text-indigo-600 hover:text-indigo-800 mt-1">
                    Copiar URL
                  </button>
                )}
              </div>
            </div>
          )
        })}
        {!resources?.length && (
          <div className="col-span-4 card p-12 text-center text-gray-400 text-sm">
            No hay recursos. Sube el primero.
          </div>
        )}
      </div>
    </div>
  )
}