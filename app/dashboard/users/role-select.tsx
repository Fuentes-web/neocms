'use client'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import type { UserRole } from '@/lib/types'

interface Props { userId: string; currentRole: UserRole }

export default function UserRoleSelect({ userId, currentRole }: Props) {
  const supabase = createClient()
  const router = useRouter()

  async function handleChange(role: string) {
    await supabase.from('profiles').update({ role }).eq('id', userId)
    router.refresh()
  }

  const colors = { admin: 'text-indigo-700 bg-indigo-50', editor: 'text-blue-700 bg-blue-50', viewer: 'text-gray-700 bg-gray-100' }

  return (
    <select
      defaultValue={currentRole}
      onChange={e => handleChange(e.target.value)}
      className={`text-xs font-medium px-2.5 py-1 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer ${colors[currentRole]}`}>
      <option value="admin">Admin</option>
      <option value="editor">Editor</option>
      <option value="viewer">Viewer</option>
    </select>
  )
}