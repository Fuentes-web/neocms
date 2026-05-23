'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, FileText, Layout, Users,
  Image, Menu, Settings, LogOut, Layers, Activity
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'
import type { Profile } from '@/lib/types'

const navItems = [
  { href: '/dashboard',            icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/pages',      icon: FileText,         label: 'Páginas' },
  { href: '/dashboard/sections',   icon: Layout,           label: 'Secciones' },
  { href: '/dashboard/users',      icon: Users,            label: 'Usuarios' },
  { href: '/dashboard/resources',  icon: Image,            label: 'Recursos' },
  { href: '/dashboard/menus',      icon: Menu,             label: 'Menús' },
  { href: '/dashboard/activity',   icon: Activity,         label: 'Actividad' },
  { href: '/dashboard/settings',   icon: Settings,         label: 'Configuración' },
]

interface Props { user: User; profile: Profile | null }

export default function Sidebar({ user, profile }: Props) {
  const pathname = usePathname()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, height: '100%', width: '260px',
      backgroundColor: 'white', borderRight: '1px solid #e5e7eb',
      display: 'flex', flexDirection: 'column', zIndex: 10
    }}>
      {/* Logo */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '20px', borderBottom: '1px solid #f3f4f6'
      }}>
        <div style={{
          width: '32px', height: '32px', backgroundColor: '#4f46e5',
          borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Layers size={18} color="white" />
        </div>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1f2937' }}>NeoCMS</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px', overflowY: 'auto' }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = href === '/dashboard'
            ? pathname === href
            : pathname.startsWith(href)
          return (
            <Link key={href} href={href} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '8px 12px', borderRadius: '8px', marginBottom: '2px',
              fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none',
              backgroundColor: isActive ? '#eef2ff' : 'transparent',
              color: isActive ? '#4338ca' : '#4b5563',
              transition: 'background-color 0.15s, color 0.15s'
            }}>
              <Icon size={16} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Usuario */}
      <div style={{ padding: '12px', borderTop: '1px solid #f3f4f6' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '8px 12px', marginBottom: '4px'
        }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            backgroundColor: '#eef2ff', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#4f46e5', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0
          }}>
            {(profile?.full_name || user.email || 'U')[0].toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 500, color: '#1f2937', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {profile?.full_name || 'Usuario'}
            </p>
            <p style={{ margin: 0, fontSize: '0.75rem', color: '#6b7280', textTransform: 'capitalize' }}>
              {profile?.role || 'editor'}
            </p>
          </div>
        </div>
        <button onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '8px 12px', borderRadius: '8px', width: '100%',
          fontSize: '0.875rem', fontWeight: 500, border: 'none',
          backgroundColor: 'transparent', color: '#dc2626',
          cursor: 'pointer', transition: 'background-color 0.15s'
        }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fef2f2')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
          <LogOut size={16} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}