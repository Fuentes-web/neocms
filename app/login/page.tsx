'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Layers } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [debug, setDebug] = useState('')
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setDebug('')

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(`Error: ${error.message} (${error.status})`)
      setLoading(false)
      return
    }

    if (data.session) {
      setDebug(`Sesión OK: ${data.user?.email}. Redirigiendo...`)
      // Redirigir con window.location en vez de router.push
      window.location.href = '/dashboard'
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontFamily: 'sans-serif',
      background: 'linear-gradient(135deg, #eef2ff 0%, #ffffff 50%, #f5f3ff 100%)'
    }}>
      <div style={{ width: '100%', maxWidth: '420px', padding: '1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '56px', height: '56px', background: '#4f46e5',
            borderRadius: '16px', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', marginBottom: '1rem'
          }}>
            <Layers size={28} color="white" />
          </div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#1f2937' }}>NeoCMS</h1>
          <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: '0.9rem' }}>Panel de administración</p>
        </div>

        <div style={{
          background: 'white', borderRadius: '12px',
          border: '1px solid #e5e7eb', padding: '2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ margin: '0 0 1.5rem', fontSize: '1.1rem', fontWeight: 600, color: '#1f2937' }}>
            Iniciar sesión
          </h2>

          {debug && (
            <div style={{
              background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px',
              padding: '10px 12px', marginBottom: '12px', fontSize: '13px', color: '#15803d'
            }}>
              {debug}
            </div>
          )}

          {error && (
            <div style={{
              background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px',
              padding: '10px 12px', marginBottom: '12px', fontSize: '13px', color: '#dc2626'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                Email
              </label>
              <input
                type="email" required value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@neocms.com"
                style={{
                  width: '100%', padding: '10px 12px', border: '1px solid #d1d5db',
                  borderRadius: '8px', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box'
                }}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>
                Contraseña
              </label>
              <input
                type="password" required value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%', padding: '10px 12px', border: '1px solid #d1d5db',
                  borderRadius: '8px', fontSize: '0.875rem', outline: 'none', boxSizing: 'border-box'
                }}
              />
            </div>
            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '11px', background: loading ? '#a5b4fc' : '#4f46e5',
              color: 'white', border: 'none', borderRadius: '8px',
              fontSize: '0.875rem', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer'
            }}>
              {loading ? 'Verificando...' : 'Entrar al panel'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}