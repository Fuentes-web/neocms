'use client'
import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Upload } from 'lucide-react'

export default function ResourceUpload({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()
  const router = useRouter()

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setLoading(true)

    const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`
    const filePath = `uploads/${fileName}`

    const { error } = await supabase.storage
      .from('resources').upload(filePath, file)

    if (!error) {
      const { data: urlData } = supabase.storage.from('resources').getPublicUrl(filePath)
      await supabase.from('resources').insert({
        name: file.name,
        file_name: fileName,
        file_path: filePath,
        file_size: file.size,
        mime_type: file.type,
        url: urlData.publicUrl,
        uploaded_by: userId,
      })
      router.refresh()
    }
    setLoading(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <>
      <input ref={inputRef} type="file" className="hidden" onChange={handleUpload}
        accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt" />
      <button onClick={() => inputRef.current?.click()} disabled={loading} className="btn-primary">
        <Upload className="w-4 h-4" />
        {loading ? 'Subiendo...' : 'Subir archivo'}
      </button>
    </>
  )
}