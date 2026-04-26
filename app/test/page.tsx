import { createClient } from '@/lib/supabase/server'

export default async function TestPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('profiles').select('*')

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Test de conexión Supabase</h1>
      {error ? (
        <p style={{ color: 'red' }}>❌ Error: {error.message}</p>
      ) : (
        <>
          <p style={{ color: 'green' }}>✅ Conexión exitosa</p>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </>
      )}
    </div>
  )
}