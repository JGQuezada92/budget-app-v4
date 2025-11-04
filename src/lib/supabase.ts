import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.')
}

// Client-side Supabase client (for browser use)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

// Server-side Supabase client (for API routes)
export function createServerClient() {
  return createClient(supabaseUrl, supabaseAnonKey)
}

// Database types for TypeScript
export interface Database {
  public: {
    Tables: {
      aop_submissions: {
        Row: {
          id: string
          department_name: string
          fiscal_year: string
          status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected'
          submitted_at: string | null
          last_updated: string
          created_at: string
          user_id: string | null
          department_head: string | null
          team_description: string | null
          responsibilities: string | null
          team_tenets: string | null
          team_count: number | null
          ai_strategy_overview: string | null
          aop_template_file_url: string | null
          aop_template_file_name: string | null
          aop_template_uploaded: boolean
          aop_template_data: any | null
          budget_accuracy_score: number | null
          credibility_score: number | null
          feasibility_score: number | null
          data_completeness_score: number | null
          overall_validation_score: number | null
          form_data: any
          completion_percentage: number
          ai_readiness_score: number | null
          confidence_score: number | null
        }
        Insert: {
          id?: string
          department_name: string
          fiscal_year: string
          status?: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected'
          submitted_at?: string | null
          last_updated?: string
          created_at?: string
          user_id?: string | null
          department_head?: string | null
          team_description?: string | null
          responsibilities?: string | null
          team_tenets?: string | null
          team_count?: number | null
          ai_strategy_overview?: string | null
          aop_template_file_url?: string | null
          aop_template_file_name?: string | null
          aop_template_uploaded?: boolean
          aop_template_data?: any | null
          budget_accuracy_score?: number | null
          credibility_score?: number | null
          feasibility_score?: number | null
          data_completeness_score?: number | null
          overall_validation_score?: number | null
          form_data?: any
          completion_percentage?: number
          ai_readiness_score?: number | null
          confidence_score?: number | null
        }
        Update: {
          id?: string
          department_name?: string
          fiscal_year?: string
          status?: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected'
          submitted_at?: string | null
          last_updated?: string
          created_at?: string
          user_id?: string | null
          department_head?: string | null
          team_description?: string | null
          responsibilities?: string | null
          team_tenets?: string | null
          team_count?: number | null
          ai_strategy_overview?: string | null
          aop_template_file_url?: string | null
          aop_template_file_name?: string | null
          aop_template_uploaded?: boolean
          aop_template_data?: any | null
          budget_accuracy_score?: number | null
          credibility_score?: number | null
          feasibility_score?: number | null
          data_completeness_score?: number | null
          overall_validation_score?: number | null
          form_data?: any
          completion_percentage?: number
          ai_readiness_score?: number | null
          confidence_score?: number | null
        }
      }
      ai_analysis_results: {
        Row: {
          id: string
          submission_id: string
          summary: string | null
          ai_readiness_score: number | null
          confidence_score: number | null
          budget_accuracy: number | null
          credibility: number | null
          feasibility: number | null
          insights: any
          recommendations: any
          risks: any
          opportunities: any
          kpi_suggestions: any
          validation_warnings: any
          analyzed_at: string
          created_at: string
        }
        Insert: {
          id?: string
          submission_id: string
          summary?: string | null
          ai_readiness_score?: number | null
          confidence_score?: number | null
          budget_accuracy?: number | null
          credibility?: number | null
          feasibility?: number | null
          insights?: any
          recommendations?: any
          risks?: any
          opportunities?: any
          kpi_suggestions?: any
          validation_warnings?: any
          analyzed_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          submission_id?: string
          summary?: string | null
          ai_readiness_score?: number | null
          confidence_score?: number | null
          budget_accuracy?: number | null
          credibility?: number | null
          feasibility?: number | null
          insights?: any
          recommendations?: any
          risks?: any
          opportunities?: any
          kpi_suggestions?: any
          validation_warnings?: any
          analyzed_at?: string
          created_at?: string
        }
      }
    }
  }
}