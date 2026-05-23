import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import UserRoleSelect from './role-select'
import { Users } from 'lucide-react'

export default async function UsersPage() {
  const supabase = await createClient()
  const { data: profiles } = await supabase
    .from('profiles').select('*').order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Usuarios</h1>
        <p className="text-gray-500 text-sm mt-1">{profiles?.length ?? 0} usuarios registrados</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
              <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Miembro desde</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {profiles?.map(profile => (
              <tr key={profile.id} className="hover:bg-gray-50/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">
                      {(profile.full_name || 'U')[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{profile.full_name || 'Sin nombre'}</p>
                      <p className="text-xs text-gray-400">{profile.id.slice(0, 8)}...</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <UserRoleSelect userId={profile.id} currentRole={profile.role} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-400">{formatDate(profile.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 card p-5">
        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-indigo-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900">Invitar usuarios</p>
            <p className="text-xs text-gray-500 mt-1">
              Los usuarios se registran a través del panel de autenticación de Supabase.
              Ve a tu proyecto en Supabase → Authentication → Users → Invite user.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}