import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import PageForm from '../page-form'
import SectionManager from '@/components/section-manager'

export default async function EditPagePage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: page } = await supabase.from('pages').select('*').eq('id', params.id).single()
  if (!page) notFound()

  const { data: sections } = await supabase
    .from('sections').select('*').eq('page_id', params.id).order('order_index')

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Editar: {page.title}</h1>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <SectionManager pageId={page.id} initialSections={sections ?? []} />
        </div>
        <div>
          <PageForm page={page} userId={user!.id} />
        </div>
      </div>
    </div>
  )
}