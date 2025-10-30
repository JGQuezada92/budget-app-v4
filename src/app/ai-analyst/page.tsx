'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  TrendingUp, 
  AlertTriangle, 
  Lightbulb, 
  Target, 
  BarChart3,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  Table,
  Shield,
  DollarSign
} from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'

interface AnalysisData {
  summary?: string
  executiveSummary?: string
  insights?: Array<{ title: string; description: string; severity?: string }>
  recommendations?: Array<{ title: string; description: string; priority?: string }>
  risks?: Array<{ title: string; description: string; severity?: string }>
  opportunities?: Array<{ title: string; description: string; potential?: string }>
  kpiSuggestions?: Array<{ title: string; description: string; rationale?: string }>
  aiReadinessScore?: number
  confidenceScore?: number
  keyMetrics?: Record<string, number>
  overallAssessment?: string
}

interface AOPData {
  fileName: string
  totalRows: number
  currentYearActuals: { data: Array<{ accountName: string; currentYearActuals: number; currentYearBudget: number; priorYearActuals: number; priorYearBudget: number; variance?: number }> }
  currentYearBudget: { data: Array<{ accountName: string; currentYearActuals: number; currentYearBudget: number; priorYearActuals: number; priorYearBudget: number; variance?: number }> }
  priorYearActuals: { data: Array<{ accountName: string; currentYearActuals: number; currentYearBudget: number; priorYearActuals: number; priorYearBudget: number; variance?: number }> }
  priorYearBudget: { data: Array<{ accountName: string; currentYearActuals: number; currentYearBudget: number; priorYearActuals: number; priorYearBudget: number; variance?: number }> }
}

interface ValidationScores {
  overallScore: number
  budgetAccuracy: number
  credibility: number
  feasibility: number
  warnings: Array<{ message: string }>
  errors: Array<{ message: string }>
  recommendations: string[]
}

export default function AIAnalystPage() {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null)
  const [loading, setLoading] = useState(true)
  const [aopData, setAopData] = useState<AOPData | null>(null)
  const [validationScores, setValidationScores] = useState<ValidationScores | null>(null)

  useEffect(() => {
    loadAnalysis()
  }, [])

  const loadAnalysis = () => {
    try {
      const storedAnalysis = localStorage.getItem('latestAnalysis')
      if (storedAnalysis) {
        const parsedData = JSON.parse(storedAnalysis)
        
        // Check if it's new format (with request and result) or old format (just result)
        if (parsedData.result) {
          setAnalysis(parsedData.result)
          // Load AOP data and validation scores from the request
          if (parsedData.request) {
            setAopData(parsedData.request.aopTemplateData)
            setValidationScores(parsedData.request.validationScores)
          }
        } else {
          setAnalysis(parsedData)
        }
      }

      // Also try to load from form data
      const formData = localStorage.getItem('aopFormData')
      if (formData) {
        const parsedFormData = JSON.parse(formData)
        if (parsedFormData.aopTemplateData) {
          setAopData(parsedFormData.aopTemplateData)
        }
        if (parsedFormData.validationScores) {
          setValidationScores(parsedFormData.validationScores)
        }
      }
    } catch (error) {
      console.error('Error loading analysis:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case 'high':
      case 'critical':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'medium':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'low':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case 'high':
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-8 py-6">
            <h1 className="text-2xl font-normal text-gray-900">AI Analyst</h1>
            <p className="text-sm text-gray-600 mt-1">AI-powered insights and analysis for your AOP submission</p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-8 py-8">

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-300 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading analysis...</p>
              </div>
            </div>
          ) : !analysis ? (
            <Card className="border border-gray-200">
              <CardContent className="p-12 text-center">
                <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-normal text-gray-900 mb-3">
                  No Analysis Available Yet
                </h3>
                <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                  Submit your AOP to receive AI-powered analysis and insights.
                </p>
                <a
                  href="/submission"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  Submit AOP
                </a>
              </CardContent>
            </Card>
          ) : (
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="bg-gray-100 p-1">
                <TabsTrigger value="overview" className="gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="risks" className="gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Risks
                </TabsTrigger>
                <TabsTrigger value="opportunities" className="gap-2">
                  <Lightbulb className="h-4 w-4" />
                  Opportunities
                </TabsTrigger>
                <TabsTrigger value="recommendations" className="gap-2">
                  <Target className="h-4 w-4" />
                  Recommendations
                </TabsTrigger>
                <TabsTrigger value="aop-data" className="gap-2">
                  <Table className="h-4 w-4" />
                  AOP Data
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                {/* Executive Summary */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-blue-600" />
                      Executive Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">
                      {analysis.executiveSummary || analysis.summary || 'Analysis completed successfully.'}
                    </p>
                  </CardContent>
                </Card>

                {/* Key Metrics */}
                {analysis.keyMetrics && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.entries(analysis.keyMetrics).map(([key, value]: [string, number]) => (
                      <Card key={key} className="border border-gray-200">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600 mb-1">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <p className="text-2xl font-bold text-gray-900">
                                {typeof value === 'number' ? value.toLocaleString() : value}
                              </p>
                            </div>
                            <div className="rounded-full bg-blue-100 p-3">
                              <TrendingUp className="h-6 w-6 text-blue-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Overall Assessment */}
                {analysis.overallAssessment && (
                  <Card className="border border-gray-200">
                    <CardHeader>
                      <CardTitle>Overall Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 leading-relaxed">
                        {analysis.overallAssessment}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Risks Tab */}
              <TabsContent value="risks" className="space-y-4">
                {analysis.risks && analysis.risks.length > 0 ? (
                  analysis.risks.map((risk, index: number) => (
                    <Card key={index} className={`border-l-4 ${getSeverityColor(risk.severity)} border border-gray-200`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            {getSeverityIcon(risk.severity)}
                            <div>
                              <CardTitle className="text-lg">{risk.title || risk.area}</CardTitle>
                              {risk.severity && (
                                <Badge variant="outline" className="mt-2">
                                  {risk.severity} Severity
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4">{risk.description || risk.issue}</p>
                        {risk.impact && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-900 mb-1">Impact:</p>
                            <p className="text-sm text-gray-700">{risk.impact}</p>
                          </div>
                        )}
                        {risk.mitigation && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-900 mb-1">Mitigation:</p>
                            <p className="text-sm text-gray-700">{risk.mitigation}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="border border-gray-200">
                    <CardContent className="p-12 text-center">
                      <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No Major Risks Identified</h3>
                      <p className="text-gray-600">Your submission appears to be well-structured with minimal risk factors.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Opportunities Tab */}
              <TabsContent value="opportunities" className="space-y-4">
                {analysis.opportunities && analysis.opportunities.length > 0 ? (
                  analysis.opportunities.map((opportunity, index: number) => (
                    <Card key={index} className="border-l-4 border-l-green-500 border border-gray-200">
                      <CardHeader>
                        <div className="flex items-start gap-3">
                          <Lightbulb className="h-5 w-5 text-green-500 mt-1" />
                          <div>
                            <CardTitle className="text-lg">{opportunity.title || opportunity.area}</CardTitle>
                            {opportunity.potential && (
                              <Badge variant="outline" className="mt-2 bg-green-50">
                                {opportunity.potential}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4">{opportunity.description || opportunity.suggestion}</p>
                        {opportunity.implementation && (
                          <div className="mt-3 p-3 bg-green-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-900 mb-1">Implementation:</p>
                            <p className="text-sm text-gray-700">{opportunity.implementation}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="border border-gray-200">
                    <CardContent className="p-12 text-center">
                      <Lightbulb className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No Opportunities Identified</h3>
                      <p className="text-gray-600">The AI analyst didn't identify specific opportunities at this time.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Recommendations Tab */}
              <TabsContent value="recommendations" className="space-y-4">
                {analysis.recommendations && analysis.recommendations.length > 0 ? (
                  analysis.recommendations.map((rec, index: number) => (
                    <Card key={index} className="border-l-4 border-l-blue-500 border border-gray-200">
                      <CardHeader>
                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-blue-500 mt-1" />
                          <div>
                            <CardTitle className="text-lg">{rec.title || `Recommendation ${index + 1}`}</CardTitle>
                            {rec.priority && (
                              <Badge variant="outline" className="mt-2">
                                {rec.priority} Priority
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4">{rec.description || rec.recommendation}</p>
                        {rec.actionItems && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-900 mb-2">Action Items:</p>
                            <ul className="text-sm text-gray-700 space-y-1">
                              {rec.actionItems.map((item: string, i: number) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="text-blue-600">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="border border-gray-200">
                    <CardContent className="p-12 text-center">
                      <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No Recommendations Available</h3>
                      <p className="text-gray-600">The AI analyst didn't provide specific recommendations at this time.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* AOP Data Tab */}
              <TabsContent value="aop-data" className="space-y-6">
                {aopData ? (
                  <>
                    {/* AOP Data Summary */}
                    <Card className="border border-gray-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Table className="h-5 w-5 text-blue-600" />
                          AOP Template Data Summary
                        </CardTitle>
                        <CardDescription>
                          Financial data extracted from your AOP template: {aopData.fileName}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-blue-900">{aopData.totalRows}</p>
                            <p className="text-sm text-blue-700">Total Rows</p>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-green-900">4</p>
                            <p className="text-sm text-green-700">Data Tables</p>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                            <p className="text-sm font-bold text-purple-900">Current Year</p>
                            <p className="text-sm text-purple-700">Actuals & Budget</p>
                          </div>
                          <div className="text-center p-4 bg-orange-50 rounded-lg">
                            <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                            <p className="text-sm font-bold text-orange-900">Prior Year</p>
                            <p className="text-sm text-orange-700">Actuals & Budget</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Validation Scores */}
                    {validationScores && (
                      <Card className="border border-gray-200">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-green-600" />
                            Data Validation Results
                          </CardTitle>
                          <CardDescription>
                            Automated validation of your AOP template data quality
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="text-center p-4 bg-gray-50 rounded-lg">
                              <p className="text-3xl font-bold text-gray-900">{validationScores.overallScore}/100</p>
                              <p className="text-sm text-gray-600">Overall Score</p>
                            </div>
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                              <p className="text-3xl font-bold text-blue-900">{validationScores.budgetAccuracy}/100</p>
                              <p className="text-sm text-blue-700">Budget Accuracy</p>
                            </div>
                            <div className="text-center p-4 bg-green-50 rounded-lg">
                              <p className="text-3xl font-bold text-green-900">{validationScores.credibility}/100</p>
                              <p className="text-sm text-green-700">Credibility</p>
                            </div>
                            <div className="text-center p-4 bg-purple-50 rounded-lg">
                              <p className="text-3xl font-bold text-purple-900">{validationScores.feasibility}/100</p>
                              <p className="text-sm text-purple-700">Feasibility</p>
                            </div>
                          </div>

                          {/* Validation Details */}
                          {(validationScores.warnings.length > 0 || validationScores.errors.length > 0) && (
                            <div className="space-y-4">
                              {validationScores.errors.length > 0 && (
                                <Alert variant="destructive">
                                  <XCircle className="h-4 w-4" />
                                  <AlertTitle>Data Errors ({validationScores.errors.length})</AlertTitle>
                                  <AlertDescription>
                                    <ul className="mt-2 space-y-1">
                                      {validationScores.errors.slice(0, 3).map((error, idx: number) => (
                                        <li key={idx}>• {error.message}</li>
                                      ))}
                                      {validationScores.errors.length > 3 && (
                                        <li>• ... and {validationScores.errors.length - 3} more errors</li>
                                      )}
                                    </ul>
                                  </AlertDescription>
                                </Alert>
                              )}

                              {validationScores.warnings.length > 0 && (
                                <Alert className="border-amber-200 bg-amber-50">
                                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                                  <AlertTitle className="text-amber-900">Warnings ({validationScores.warnings.length})</AlertTitle>
                                  <AlertDescription className="text-amber-800">
                                    <ul className="mt-2 space-y-1">
                                      {validationScores.warnings.slice(0, 3).map((warning, idx: number) => (
                                        <li key={idx}>• {warning.message}</li>
                                      ))}
                                      {validationScores.warnings.length > 3 && (
                                        <li>• ... and {validationScores.warnings.length - 3} more warnings</li>
                                      )}
                                    </ul>
                                  </AlertDescription>
                                </Alert>
                              )}
                            </div>
                          )}

                          {/* Recommendations */}
                          {validationScores.recommendations.length > 0 && (
                            <div className="mt-6">
                              <h4 className="font-medium text-gray-900 mb-3">Recommendations</h4>
                              <ul className="space-y-2">
                                {validationScores.recommendations.map((rec: string, idx: number) => (
                                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                    <span className="text-blue-600 mt-1">•</span>
                                    <span>{rec}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* AOP Tables Preview */}
                    <Card className="border border-gray-200">
                      <CardHeader>
                        <CardTitle>Financial Data Tables</CardTitle>
                        <CardDescription>
                          Preview of the four financial data tables from your AOP template
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {[
                            { name: 'Current Year Actuals', data: aopData.currentYearActuals },
                            { name: 'Current Year Budget', data: aopData.currentYearBudget },
                            { name: 'Prior Year Actuals', data: aopData.priorYearActuals },
                            { name: 'Prior Year Budget', data: aopData.priorYearBudget }
                          ].map((table, tableIdx) => (
                            <div key={tableIdx} className="border border-gray-200 rounded-lg p-4">
                              <h4 className="font-medium text-gray-900 mb-3">{table.name}</h4>
                              <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                  <thead>
                                    <tr className="border-b border-gray-200">
                                      <th className="text-left py-2 px-3">Account</th>
                                      <th className="text-right py-2 px-3">Current Year Actuals</th>
                                      <th className="text-right py-2 px-3">Current Year Budget</th>
                                      <th className="text-right py-2 px-3">Prior Year Actuals</th>
                                      <th className="text-right py-2 px-3">Prior Year Budget</th>
                                      <th className="text-right py-2 px-3">Variance</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {table.data.data.slice(0, 5).map((row, rowIdx: number) => (
                                      <tr key={rowIdx} className="border-b border-gray-100">
                                        <td className="py-2 px-3 font-medium">{row.accountName}</td>
                                        <td className="py-2 px-3 text-right">${row.currentYearActuals.toLocaleString()}</td>
                                        <td className="py-2 px-3 text-right">${row.currentYearBudget.toLocaleString()}</td>
                                        <td className="py-2 px-3 text-right">${row.priorYearActuals.toLocaleString()}</td>
                                        <td className="py-2 px-3 text-right">${row.priorYearBudget.toLocaleString()}</td>
                                        <td className="py-2 px-3 text-right">
                                          {row.variance !== undefined ? (
                                            <span className={row.variance > 0 ? 'text-green-600' : 'text-red-600'}>
                                              {row.variance.toFixed(1)}%
                                            </span>
                                          ) : '-'}
                                        </td>
                                      </tr>
                                    ))}
                                    {table.data.data.length > 5 && (
                                      <tr>
                                        <td colSpan={6} className="py-2 px-3 text-center text-gray-500 text-sm">
                                          ... and {table.data.data.length - 5} more rows
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card className="border border-gray-200">
                    <CardContent className="p-12 text-center">
                      <Table className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No AOP Data Available</h3>
                      <p className="text-gray-600 mb-6">
                        Upload an AOP template in the submission form to see your financial data analysis here.
                      </p>
                      <a
                        href="/submission"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors"
                      >
                        <FileText className="h-4 w-4" />
                        Upload AOP Template
                      </a>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          )}
        </main>
      </div>
    </AppLayout>
  )
}

