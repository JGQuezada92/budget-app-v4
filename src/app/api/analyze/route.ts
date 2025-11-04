import { NextRequest, NextResponse } from 'next/server'
import { analyzeSubmission } from '@/lib/ai-analysis'
import { createServerClient } from '@/lib/supabase'
import type { AOPTemplateData, ValidationScores } from '@/types/aop'

function calculateCompletionPercentage(formData: any, aopTemplateData?: AOPTemplateData): number {
  let completed = 0
  let total = 0

  // Check form completion
  const formFields = [
    'departmentName', 'fiscalYear', 'teamDescription', 'responsibilities', 
    'departmentHead', 'aiStrategyOverview'
  ]
  
  formFields.forEach(field => {
    total++
    if (formData?.[field] && formData[field].toString().trim() !== '') {
      completed++
    }
  })

  // Check metrics
  total++
  if (formData?.businessMetrics && formData.businessMetrics.length > 0) {
    completed++
  }

  // Check initiatives
  total++
  if (formData?.initiatives && formData.initiatives.length > 0) {
    completed++
  }

  // Check AOP template data
  total++
  if (aopTemplateData && aopTemplateData.totalRows > 0) {
    completed++
  }

  return Math.round((completed / total) * 100)
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerClient()
    const body = await request.json()
    
    // Extract AOP template data and validation scores
    const aopTemplateData: AOPTemplateData | undefined = body.aopTemplateData
    const validationScores: ValidationScores | undefined = body.validationScores
    
    // If submissionId is provided, update existing submission; otherwise create new one
    let submission
    if (body.submissionId) {
      // Update existing submission
      const { data: updatedSubmission, error: updateError } = await supabase
        .from('aop_submissions')
        .update({
          department_head: body.aopFormData?.departmentHead || null,
          team_description: body.aopFormData?.teamDescription || null,
          responsibilities: body.aopFormData?.responsibilities || null,
          ai_strategy_overview: body.aopFormData?.aiStrategyOverview || null,
          form_data: body.aopFormData || {},
          completion_percentage: calculateCompletionPercentage(body.aopFormData, aopTemplateData),
          last_updated: new Date().toISOString()
        })
        .eq('id', body.submissionId)
        .select()
        .single()

      if (updateError) {
        console.error('Database update error:', updateError)
        return NextResponse.json(
          { error: 'Failed to update submission in database' },
          { status: 500 }
        )
      }
      submission = updatedSubmission
      console.log('✅ Submission updated in database:', submission.id)
    } else {
      // Create new submission
      const { data: newSubmission, error: submissionError } = await supabase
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
          completion_percentage: calculateCompletionPercentage(body.aopFormData, aopTemplateData)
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
      submission = newSubmission
      console.log('✅ Submission saved to database:', submission.id)
    }
    
    // Save AOP template data if provided
    let aopTemplateDataId = null
    if (aopTemplateData) {
      const { data: aopData, error: aopError } = await supabase
        .from('aop_template_data')
        .insert({
          submission_id: submission.id,
          current_year_actuals: aopTemplateData.currentYearActuals,
          current_year_budget: aopTemplateData.currentYearBudget,
          prior_year_actuals: aopTemplateData.priorYearActuals,
          prior_year_budget: aopTemplateData.priorYearBudget,
          file_name: aopTemplateData.fileName,
          total_rows: aopTemplateData.totalRows
        })
        .select()
        .single()

      if (aopError) {
        console.error('AOP template data save error:', aopError)
      } else {
        aopTemplateDataId = aopData.id
        console.log('✅ AOP template data saved to database:', aopData.id)
      }
    }

    // Save validation results if provided
    let validationResultsId = null
    if (validationScores) {
      const { data: validationData, error: validationError } = await supabase
        .from('validation_results')
        .insert({
          submission_id: submission.id,
          budget_accuracy: validationScores.budgetAccuracy,
          credibility: validationScores.credibility,
          feasibility: validationScores.feasibility,
          overall_score: validationScores.overallScore,
          warnings: validationScores.warnings,
          errors: validationScores.errors,
          recommendations: validationScores.recommendations
        })
        .select()
        .single()

      if (validationError) {
        console.error('Validation results save error:', validationError)
      } else {
        validationResultsId = validationData.id
        console.log('✅ Validation results saved to database:', validationData.id)
      }
    }

    // Note: The schema doesn't have aop_template_data_id or validation_results_id fields
    // These are handled via foreign keys in the related tables
    
    // Then run the AI analysis
    const analysis = await analyzeSubmission({
      departmentName: body.departmentName,
      fiscalYear: body.fiscalYear,
      historicalData: body.historicalData || [],
      budgetData: body.budgetData || [],
      aopFormData: body.aopFormData,
      supportingDocs: body.supportingDocs,
      aopTemplateData,
      validationScores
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
