import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import { Layout } from 'lucide-react'

export default async function SectionsPage() {
  const supabase = await createClient()
  const { data: sections } = await supabase
    .from('sections')
    .select('*, pages(title)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1f2937', margin: 0 }}>
          Secciones
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '4px' }}>
          {sections?.length ?? 0} secciones en total
        </p>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            <tr>
              {['Nombre', 'Tipo', 'Página', 'Estado', 'Fecha'].map(h => (
                <th key={h} style={{
                  textAlign: 'left', padding: '12px 24px',
                  fontSize: '0.75rem', fontWeight: 500,
                  color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em'
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sections?.map((section, i) => (
              <tr key={section.id} style={{
                borderBottom: '1px solid #f9fafb',
                backgroundColor: i % 2 === 0 ? 'white' : '#fafafa'
              }}>
                <td style={{ padding: '12px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Layout size={16} color="#9ca3af" />
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#1f2937' }}>
                      {section.name}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '12px 24px' }}>
                  <span style={{
                    fontSize: '0.75rem', padding: '2px 8px',
                    backgroundColor: '#eef2ff', color: '#4f46e5',
                    borderRadius: '9999px', fontWeight: 500
                  }}>
                    {section.type}
                  </span>
                </td>
                <td style={{ padding: '12px 24px', fontSize: '0.875rem', color: '#6b7280' }}>
                  {(section as any).pages?.title || '—'}
                </td>
                <td style={{ padding: '12px 24px' }}>
                  <span style={{
                    fontSize: '0.75rem', padding: '2px 8px', borderRadius: '9999px', fontWeight: 500,
                    backgroundColor: section.is_active ? '#dcfce7' : '#f3f4f6',
                    color: section.is_active ? '#15803d' : '#6b7280'
                  }}>
                    {section.is_active ? 'Activo' : 'Oculto'}
                  </span>
                </td>
                <td style={{ padding: '12px 24px', fontSize: '0.875rem', color: '#9ca3af' }}>
                  {formatDate(section.created_at)}
                </td>
              </tr>
            ))}
            {!sections?.length && (
              <tr>
                <td colSpan={5} style={{
                  padding: '3rem', textAlign: 'center',
                  color: '#9ca3af', fontSize: '0.875rem'
                }}>
                  No hay secciones aún. Créalas desde el editor de páginas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}