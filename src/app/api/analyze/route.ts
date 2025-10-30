import { NextRequest, NextResponse } from 'next/server'
import { analyzeSubmission } from '@/lib/ai-analysis'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // First, save the submission to the database
    const { data: submission, error: submissionError } = await supabase
      .from('aop_submissions')
      .insert({
        department_name: body.departmentName,
        fiscal_year: body.fiscalYear,
        department_head: body.aopFormData?.departmentHead || null,
        team_description: body.aopFormData?.teamDescription || null,
        responsibilities: body.aopFormData?.responsibilities || null,
        ai_strategy_overview: body.aopFormData?.aiStrategyOverview || null,
        form_data: body.aopFormData || {},
        status: 'draft',
        completion_percentage: 0
      })
      .select()
      .single()

    if (submissionError) {
      console.error('Database error:', submissionError)
      return NextResponse.json(
        { error: 'Failed to save submission to database' },
        { status: 500 }
      )
    }

    console.log('✅ Submission saved to database:', submission.id)
    
    // Then run the AI analysis
    const analysis = await analyzeSubmission({
      departmentName: body.departmentName,
      fiscalYear: body.fiscalYear,
      historicalData: body.historicalData || [],
      budgetData: body.budgetData || [],
      aopFormData: body.aopFormData,
      supportingDocs: body.supportingDocs
    })

    // Save the analysis results to the database
    const { error: analysisError } = await supabase
      .from('ai_analysis_results')
      .insert({
        submission_id: submission.id,
        summary: analysis.summary,
        ai_readiness_score: analysis.aiReadinessScore,
        confidence_score: analysis.confidenceScore,
        insights: analysis.insights,
        recommendations: analysis.recommendations,
        risks: analysis.risks,
        opportunities: analysis.opportunities,
        kpi_suggestions: analysis.kpiSuggestions
      })

    if (analysisError) {
      console.error('Analysis save error:', analysisError)
      // Don't fail the request, just log the error
    } else {
      console.log('✅ Analysis results saved to database')
    }

    return NextResponse.json({
      ...analysis,
      submissionId: submission.id
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: 'Failed to analyze submission' },
      { status: 500 }
    )
  }
}
