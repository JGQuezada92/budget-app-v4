import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

// GET - Fetch a single submission by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from('aop_submissions')
      .select('*')
      .eq('id', params.id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Submission not found' },
          { status: 404 }
        )
      }
      console.error('Error fetching submission:', error)
      return NextResponse.json(
        { error: 'Failed to fetch submission', details: error.message },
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

// PUT - Update a submission
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient()
    const body = await request.json()

    const updateData: any = {
      last_updated: new Date().toISOString(),
    }

    // Update fields if provided
    if (body.departmentName !== undefined) updateData.department_name = body.departmentName
    if (body.fiscalYear !== undefined) updateData.fiscal_year = body.fiscalYear
    if (body.status !== undefined) updateData.status = body.status
    if (body.formData !== undefined) updateData.form_data = body.formData
    if (body.completionPercentage !== undefined) updateData.completion_percentage = body.completionPercentage
    if (body.departmentHead !== undefined) updateData.department_head = body.departmentHead
    if (body.teamDescription !== undefined) updateData.team_description = body.teamDescription
    if (body.responsibilities !== undefined) updateData.responsibilities = body.responsibilities
    if (body.teamTenets !== undefined) updateData.team_tenets = body.teamTenets
    if (body.teamCount !== undefined) updateData.team_count = body.teamCount
    if (body.aiStrategyOverview !== undefined) updateData.ai_strategy_overview = body.aiStrategyOverview

    // If status is being set to submitted, set submitted_at
    if (body.status === 'submitted' && !body.submittedAt) {
      updateData.submitted_at = new Date().toISOString()
    }

    const { data, error } = await supabase
      .from('aop_submissions')
      .update(updateData)
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating submission:', error)
      return NextResponse.json(
        { error: 'Failed to update submission', details: error.message },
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

// DELETE - Delete a submission
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = createServerClient()
    const { error } = await supabase
      .from('aop_submissions')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Error deleting submission:', error)
      return NextResponse.json(
        { error: 'Failed to delete submission', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Unexpected error', details: error.message },
      { status: 500 }
    )
  }
}

