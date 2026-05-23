import { createClient } from '@/lib/supabase/server'
import PageForm from '../page-form'

export default async function NewPagePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Nueva página</h1>
        <p className="text-gray-500 text-sm mt-1">Crea una nueva página para tu sitio</p>
      </div>
      <PageForm userId={user!.id} />
    </div>
  )
}