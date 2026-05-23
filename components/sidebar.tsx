'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, FileText, Layout, Users, Image,
  Menu, Settings, LogOut, Layers, Activity
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import type { User } from '@supabase/supabase-js'
import type { Profile } from '@/lib/types'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/pages', icon: FileText, label: 'Páginas' },
  { href: '/dashboard/sections', icon: Layout, label: 'Secciones' },
  { href: '/dashboard/users', icon: Users, label: 'Usuarios' },
  { href: '/dashboard/resources', icon: Image, label: 'Recursos' },
  { href: '/dashboard/menus', icon: Menu, label: 'Menús' },
  { href: '/dashboard/activity', icon: Activity, label: 'Actividad' },
  { href: '/dashboard/settings', icon: Settings, label: 'Configuración' },
]

interface Props { user: User; profile: Profile | null }

export default function Sidebar({ user, profile }: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-[260px] bg-white border-r border-gray-200 flex flex-col z-10">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Layers className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-gray-900 text-lg">NeoCMS</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = href === '/dashboard'
            ? pathname === href
            : pathname.startsWith(href)
          return (
            <Link key={href} href={href}
              className={cn('sidebar-link', isActive && 'active')}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 py-2 mb-1">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold">
            {(profile?.full_name || user.email || 'U')[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {profile?.full_name || 'Usuario'}
            </p>
            <p className="text-xs text-gray-500 truncate capitalize">
              {profile?.role || 'editor'}
            </p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="sidebar-link w-full text-red-600 hover:bg-red-50 hover:text-red-700">
          <LogOut className="w-4 h-4" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}