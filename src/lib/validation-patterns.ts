/**
 * Validation Patterns and Scoring
 * Calculates validation scores for AOP submissions
 */

import type { AOPTemplateData, ValidationScores, ValidationError } from '@/types/aop'

export function calculateValidationScores(aopData: AOPTemplateData): ValidationScores {
  const warnings: ValidationError[] = []
  const errors: ValidationError[] = []
  const recommendations: string[] = []

  // Calculate budget accuracy score
  const budgetAccuracy = calculateBudgetAccuracy(aopData, warnings, errors)
  
  // Calculate credibility score
  const credibility = calculateCredibility(aopData, warnings, errors)
  
  // Calculate feasibility score
  const feasibility = calculateFeasibility(aopData, warnings, errors)

  // Calculate overall score (weighted average)
  const overallScore = Math.round((budgetAccuracy * 0.4 + credibility * 0.3 + feasibility * 0.3))

  // Generate recommendations based on scores
  generateRecommendations(budgetAccuracy, credibility, feasibility, recommendations)

  return {
    budgetAccuracy,
    credibility,
    feasibility,
    overallScore,
    warnings,
    errors,
    recommendations
  }
}

function calculateBudgetAccuracy(aopData: AOPTemplateData, warnings: ValidationError[], errors: ValidationError[]): number {
  let score = 100
  let totalVariance = 0
  let varianceCount = 0

  // Analyze variance between actuals and budget
  const tables = [aopData.currentYearActuals, aopData.currentYearBudget]
  
  tables.forEach(table => {
    table.data.forEach(row => {
      if (row.currentYearActuals !== 0 && row.currentYearBudget !== 0) {
        const variance = Math.abs(row.variance || 0)
        totalVariance += variance
        varianceCount++

        // Flag high variances
        if (variance > 50) {
          errors.push({
            type: 'error',
            message: `${row.accountName}: Variance between actuals and budget is ${variance.toFixed(1)}%`,
            field: 'variance',
            value: variance
          })
          score -= 20
        } else if (variance > 25) {
          warnings.push({
            type: 'warning',
            message: `${row.accountName}: High variance of ${variance.toFixed(1)}% between actuals and budget`,
            field: 'variance',
            value: variance
          })
          score -= 10
        }
      }
    })
  })

  // Check for missing data
  if (varianceCount === 0) {
    errors.push({
      type: 'error',
      message: 'No variance data available - check if actuals and budget values are provided',
      field: 'data_completeness'
    })
    score = 0
  } else {
    const avgVariance = totalVariance / varianceCount
    if (avgVariance > 30) {
      warnings.push({
        type: 'warning',
        message: `Average variance across all accounts is ${avgVariance.toFixed(1)}%`,
        field: 'average_variance',
        value: avgVariance
      })
      score -= 15
    }
  }

  return Math.max(0, score)
}

function calculateCredibility(aopData: AOPTemplateData, warnings: ValidationError[], errors: ValidationError[]): number {
  let score = 100

  // Check for data consistency
  const tables = [aopData.currentYearActuals, aopData.currentYearBudget, aopData.priorYearActuals, aopData.priorYearBudget]
  
  // Check for negative values where they shouldn't be
  tables.forEach(table => {
    table.data.forEach(row => {
      if (row.currentYearActuals < 0) {
        warnings.push({
          type: 'warning',
          message: `${row.accountName}: Negative actuals value may indicate data entry error`,
          field: 'currentYearActuals',
          value: row.currentYearActuals
        })
        score -= 5
      }
      
      if (row.currentYearBudget < 0) {
        warnings.push({
          type: 'warning',
          message: `${row.accountName}: Negative budget value may indicate data entry error`,
          field: 'currentYearBudget',
          value: row.currentYearBudget
        })
        score -= 5
      }
    })
  })

  // Check for unrealistic YoY changes
  aopData.currentYearActuals.data.forEach(row => {
    if (row.yoyChange !== undefined) {
      if (Math.abs(row.yoyChange) > 200) {
        errors.push({
          type: 'error',
          message: `${row.accountName}: YoY change of ${row.yoyChange.toFixed(1)}% seems unrealistic`,
          field: 'yoyChange',
          value: row.yoyChange
        })
        score -= 25
      } else if (Math.abs(row.yoyChange) > 100) {
        warnings.push({
          type: 'warning',
          message: `${row.accountName}: Large YoY change of ${row.yoyChange.toFixed(1)}% - verify data accuracy`,
          field: 'yoyChange',
          value: row.yoyChange
        })
        score -= 10
      }
    }
  })

  // Check for missing account codes or names
  tables.forEach(table => {
    table.data.forEach(row => {
      if (!row.accountCode || row.accountCode.trim() === '') {
        warnings.push({
          type: 'warning',
          message: `${row.accountName}: Missing account code`,
          field: 'accountCode'
        })
        score -= 5
      }
      
      if (!row.accountName || row.accountName.trim() === '') {
        errors.push({
          type: 'error',
          message: 'Row missing account name',
          field: 'accountName'
        })
        score -= 15
      }
    })
  })

  return Math.max(0, score)
}

function calculateFeasibility(aopData: AOPTemplateData, warnings: ValidationError[], errors: ValidationError[]): number {
  let score = 100

  // Check for reasonable budget growth patterns
  const currentYearActuals = aopData.currentYearActuals.data
  const currentYearBudget = aopData.currentYearBudget.data
  const priorYearActuals = aopData.priorYearActuals.data

  // Compare current year budget vs prior year actuals for growth patterns
  currentYearBudget.forEach(budgetRow => {
    const actualRow = currentYearActuals.find(a => a.accountCode === budgetRow.accountCode)
    const priorRow = priorYearActuals.find(p => p.accountCode === budgetRow.accountCode)

    if (actualRow && priorRow && priorRow.currentYearActuals > 0) {
      const budgetGrowth = ((budgetRow.currentYearBudget - priorRow.currentYearActuals) / priorRow.currentYearActuals) * 100
      
      if (budgetGrowth > 100) {
        errors.push({
          type: 'error',
          message: `${budgetRow.accountName}: Budget growth of ${budgetGrowth.toFixed(1)}% seems unrealistic`,
          field: 'budget_growth',
          value: budgetGrowth
        })
        score -= 30
      } else if (budgetGrowth > 50) {
        warnings.push({
          type: 'warning',
          message: `${budgetRow.accountName}: High budget growth of ${budgetGrowth.toFixed(1)}% - verify justification`,
          field: 'budget_growth',
          value: budgetGrowth
        })
        score -= 15
      }
    }
  })

  // Check for zero values where they might indicate missing data
  const allTables = [aopData.currentYearActuals, aopData.currentYearBudget, aopData.priorYearActuals, aopData.priorYearBudget]
  allTables.forEach(table => {
    const zeroCount = table.data.filter(row => 
      row.currentYearActuals === 0 && row.currentYearBudget === 0 && 
      row.priorYearActuals === 0 && row.priorYearBudget === 0
    ).length

    if (zeroCount > table.data.length * 0.5) {
      warnings.push({
        type: 'warning',
        message: `${table.tableName}: ${zeroCount} out of ${table.data.length} rows have zero values`,
        field: 'zero_values',
        value: zeroCount
      })
      score -= 10
    }
  })

  return Math.max(0, score)
}

function generateRecommendations(budgetAccuracy: number, credibility: number, feasibility: number, recommendations: string[]): void {
  if (budgetAccuracy < 70) {
    recommendations.push('Review budget vs actuals variance - consider more conservative budgeting approach')
  }
  
  if (credibility < 70) {
    recommendations.push('Verify data accuracy and completeness - check for data entry errors')
  }
  
  if (feasibility < 70) {
    recommendations.push('Review budget growth assumptions - ensure they are realistic and justified')
  }

  if (budgetAccuracy < 50 || credibility < 50 || feasibility < 50) {
    recommendations.push('Consider requesting additional supporting documentation for budget assumptions')
  }

  if (budgetAccuracy >= 80 && credibility >= 80 && feasibility >= 80) {
    recommendations.push('Budget submission shows strong data quality and realistic assumptions')
  }
}



