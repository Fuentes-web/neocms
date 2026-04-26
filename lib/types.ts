export type UserRole = 'admin' | 'editor' | 'viewer'
export type PageStatus = 'draft' | 'published' | 'archived'
export type SectionType = 'hero' | 'content' | 'gallery' | 'cta' | 'features' | 'testimonials' | 'custom'

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Page {
  id: string
  title: string
  slug: string
  content: Record<string, unknown>
  meta_title: string | null
  meta_description: string | null
  status: PageStatus
  author_id: string | null
  published_at: string | null
  created_at: string
  updated_at: string
  profiles?: Profile
}

export interface Section {
  id: string
  page_id: string
  name: string
  type: SectionType
  content: Record<string, unknown>
  order_index: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Resource {
  id: string
  name: string
  file_name: string
  file_path: string
  file_size: number | null
  mime_type: string | null
  url: string | null
  alt_text: string | null
  uploaded_by: string | null
  created_at: string
}

export interface Menu {
  id: string
  name: string
  location: string
  created_at: string
  menu_items?: MenuItem[]
}

export interface MenuItem {
  id: string
  menu_id: string
  parent_id: string | null
  label: string
  url: string | null
  page_id: string | null
  order_index: number
  target: '_self' | '_blank'
}

export interface SiteSetting {
  id: string
  key: string
  value: unknown
  updated_at: string
}

export interface ActivityLog {
  id: string
  user_id: string | null
  action: string
  entity_type: string | null
  entity_id: string | null
  metadata: Record<string, unknown>
  created_at: string
  profiles?: Profile
}