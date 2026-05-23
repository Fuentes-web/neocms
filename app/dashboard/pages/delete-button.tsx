'use client'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function DeletePageButton({ id }: { id: string }) {
  const router = useRouter()
  const supabase = createClient()

  async function handleDelete() {
    if (!confirm('¿Eliminar esta página? Esta acción no se puede deshacer.')) return
    await supabase.from('pages').delete().eq('id', id)
    router.refresh()
  }

  return (
    <button onClick={handleDelete} className="text-xs text-red-600 hover:text-red-800 font-medium">
      Eliminar
    </button>
  )
}