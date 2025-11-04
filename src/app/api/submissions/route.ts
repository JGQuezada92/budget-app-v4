import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

// GET - Fetch submissions for current user
export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const fiscalYear = searchParams.get('fiscalYear')

    let query = supabase
      .from('aop_submissions')
      .select('*')
      .order('created_at', { ascending: false })

    // Filter by status if provided
    if (status && status !== 'all') {
      query = query.eq('status', status)
    }

    // Filter by fiscal year if provided
    if (fiscalYear && fiscalYear !== 'all') {
      query = query.eq('fiscal_year', fiscalYear)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching submissions:', error)
      return NextResponse.json(
        { error: 'Failed to fetch submissions', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ submissions: data || [] })
  } catch (error: any) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Unexpected error', details: error.message },
      { status: 500 }
    )
  }
}

// POST - Create a new submission
export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient()
    const body = await request.json()

    const submissionData = {
      department_name: body.departmentName,
      fiscal_year: body.fiscalYear,
      status: body.status || 'draft',
      department_head: body.formData?.departmentHead || null,
      team_description: body.formData?.teamDescription || null,
      responsibilities: body.formData?.responsibilities || null,
      team_tenets: body.formData?.teamTenets || null,
      team_count: body.formData?.teamCount || null,
      ai_strategy_overview: body.formData?.aiStrategyOverview || null,
      form_data: body.formData || {},
      completion_percentage: body.completionPercentage || 0,
      user_id: body.userId || null, // Will be set from auth session in production
    }

    const { data, error } = await supabase
      .from('aop_submissions')
      .insert(submissionData)
      .select()
      .single()

    if (error) {
      console.error('Error creating submission:', error)
      return NextResponse.json(
        { error: 'Failed to create submission', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ submission: data })
  } catch (error: any) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Unexpected error', details: error.message },
      { status: 500 }
    )
  }
}

