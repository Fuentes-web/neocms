'use client'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'

export default function ResourceDelete({ id, filePath }: { id: string; filePath: string }) {
  const supabase = createClient()
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('¿Eliminar este recurso?')) return
    await supabase.storage.from('resources').remove([filePath])
    await supabase.from('resources').delete().eq('id', id)
    router.refresh()
  }

  return (
    <button onClick={handleDelete}
      className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700">
      <Trash2 className="w-3 h-3" />
    </button>
  )
}