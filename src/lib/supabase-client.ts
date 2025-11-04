/**
 * Client-side Supabase utilities
 * These functions are safe to call from React components
 */

import { supabase } from './supabase'

export interface Submission {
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

/**
 * Fetch all submissions for the current user
 */
export async function fetchSubmissions(options?: {
  status?: string
  fiscalYear?: string
}): Promise<Submission[]> {
  try {
    let query = supabase
      .from('aop_submissions')
      .select('*')
      .order('created_at', { ascending: false })

    if (options?.status && options.status !== 'all') {
      query = query.eq('status', options.status)
    }

    if (options?.fiscalYear && options.fiscalYear !== 'all') {
      query = query.eq('fiscal_year', options.fiscalYear)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching submissions:', error)
      throw error
    }

    return data || []
  } catch (error) {
    console.error('Failed to fetch submissions:', error)
    throw error
  }
}

/**
 * Fetch a single submission by ID
 */
export async function fetchSubmission(id: string): Promise<Submission | null> {
  try {
    const { data, error } = await supabase
      .from('aop_submissions')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return null // Not found
      }
      console.error('Error fetching submission:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to fetch submission:', error)
    throw error
  }
}

/**
 * Create a new submission
 */
export async function createSubmission(submissionData: {
  departmentName: string
  fiscalYear: string
  status?: 'draft' | 'submitted'
  formData: any
  completionPercentage?: number
  userId?: string | null
}): Promise<Submission> {
  try {
    const { data, error } = await supabase
      .from('aop_submissions')
      .insert({
        department_name: submissionData.departmentName,
        fiscal_year: submissionData.fiscalYear,
        status: submissionData.status || 'draft',
        department_head: submissionData.formData?.departmentHead || null,
        team_description: submissionData.formData?.teamDescription || null,
        responsibilities: submissionData.formData?.responsibilities || null,
        team_tenets: submissionData.formData?.teamTenets || null,
        team_count: submissionData.formData?.teamCount || null,
        ai_strategy_overview: submissionData.formData?.aiStrategyOverview || null,
        form_data: submissionData.formData || {},
        completion_percentage: submissionData.completionPercentage || 0,
        user_id: submissionData.userId || null,
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating submission:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to create submission:', error)
    throw error
  }
}

/**
 * Update an existing submission
 */
export async function updateSubmission(
  id: string,
  updates: {
    departmentName?: string
    fiscalYear?: string
    status?: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected'
    formData?: any
    completionPercentage?: number
    departmentHead?: string
    teamDescription?: string
    responsibilities?: string
    teamTenets?: string
    teamCount?: number
    aiStrategyOverview?: string
  }
): Promise<Submission> {
  try {
    const updateData: any = {
      last_updated: new Date().toISOString(),
    }

    if (updates.departmentName !== undefined) updateData.department_name = updates.departmentName
    if (updates.fiscalYear !== undefined) updateData.fiscal_year = updates.fiscalYear
    if (updates.status !== undefined) {
      updateData.status = updates.status
      if (updates.status === 'submitted') {
        updateData.submitted_at = new Date().toISOString()
      }
    }
    if (updates.formData !== undefined) updateData.form_data = updates.formData
    if (updates.completionPercentage !== undefined) updateData.completion_percentage = updates.completionPercentage
    if (updates.departmentHead !== undefined) updateData.department_head = updates.departmentHead
    if (updates.teamDescription !== undefined) updateData.team_description = updates.teamDescription
    if (updates.responsibilities !== undefined) updateData.responsibilities = updates.responsibilities
    if (updates.teamTenets !== undefined) updateData.team_tenets = updates.teamTenets
    if (updates.teamCount !== undefined) updateData.team_count = updates.teamCount
    if (updates.aiStrategyOverview !== undefined) updateData.ai_strategy_overview = updates.aiStrategyOverview

    const { data, error } = await supabase
      .from('aop_submissions')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating submission:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to update submission:', error)
    throw error
  }
}

/**
 * Delete a submission
 */
export async function deleteSubmission(id: string): Promise<void> {
  try {
    const { error } = await supabase
      .from('aop_submissions')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting submission:', error)
      throw error
    }
  } catch (error) {
    console.error('Failed to delete submission:', error)
    throw error
  }
}

/**
 * Fetch AI analysis results for a submission
 */
export async function fetchAnalysisResults(submissionId: string) {
  try {
    const { data, error } = await supabase
      .from('ai_analysis_results')
      .select('*')
      .eq('submission_id', submissionId)
      .order('analyzed_at', { ascending: false })
      .limit(1)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return null // Not found
      }
      console.error('Error fetching analysis results:', error)
      throw error
    }

    return data
  } catch (error) {
    console.error('Failed to fetch analysis results:', error)
    throw error
  }
}

