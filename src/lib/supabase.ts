import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          project_name: string
          name: string
          user_id: string
          file_name: string
          file_size: number
          status: string
          zip_file_url?: string
          total_vms?: number
          total_cost?: number
          total_monthly_cost?: number
          vm_count?: number
          upload_date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_name: string
          name?: string
          user_id?: string
          file_name: string
          file_size: number
          status?: string
          zip_file_url?: string
          total_vms?: number
          total_cost?: number
          total_monthly_cost?: number
          vm_count?: number
          upload_date?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_name?: string
          name?: string
          user_id?: string
          file_name?: string
          file_size?: number
          status?: string
          zip_file_url?: string
          total_vms?: number
          total_cost?: number
          total_monthly_cost?: number
          vm_count?: number
          upload_date?: string
          created_at?: string
          updated_at?: string
        }
      }
      project_vms: {
        Row: {
          id: string
          project_id: string
          vm_name: string
          cpu_count: number
          memory_gb: number
          storage_gb?: number
          estimated_cost?: number
          optimization_potential?: number
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          vm_name: string
          cpu_count: number
          memory_gb: number
          storage_gb?: number
          estimated_cost?: number
          optimization_potential?: number
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          vm_name?: string
          cpu_count?: number
          memory_gb?: number
          storage_gb?: number
          estimated_cost?: number
          optimization_potential?: number
          created_at?: string
        }
      }
      project_recommendations: {
        Row: {
          id: string
          project_id: string
          title: string
          description: string
          potential_savings?: number
          priority: string
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          title: string
          description: string
          potential_savings?: number
          priority?: string
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          title?: string
          description?: string
          potential_savings?: number
          priority?: string
          created_at?: string
        }
      }
    }
  }
}