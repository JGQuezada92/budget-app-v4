'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Upload, FileText, CheckCircle, AlertCircle, Info, Download, Loader2 } from 'lucide-react'
import Papa from 'papaparse'
import { parseAOPTemplate, validateAOPTemplate } from '@/lib/aop-parser'
import { calculateValidationScores } from '@/lib/validation-patterns'
import type { AOPTemplateData, ValidationScores } from '@/types/aop'

interface Props {
  formData: any
  setFormData: (data: any) => void
}

export default function FileUploadsSection({ formData, setFormData }: Props) {
  const [aopTemplateFile, setAopTemplateFile] = useState<File | null>(null)
  const [supportingDocs, setSupportingDocs] = useState<File[]>([])
  const [parseError, setParseError] = useState<string | null>(null)
  const [isParsing, setIsParsing] = useState(false)
  const [aopTemplateData, setAopTemplateData] = useState<AOPTemplateData | null>(null)
  const [validationScores, setValidationScores] = useState<ValidationScores | null>(null)

  const onAopTemplateDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      setAopTemplateFile(file)
      setParseError(null)
      setIsParsing(true)

      try {
        // Parse the AOP template
        const parsedData = await parseAOPTemplate(file)
        
        // Validate the parsed data
        const validation = validateAOPTemplate(parsedData)
        if (!validation.isValid) {
          setParseError(`Validation failed: ${validation.errors.join(', ')}`)
          setIsParsing(false)
          return
        }

        // Calculate validation scores
        const scores = calculateValidationScores(parsedData)
        
        // Store the parsed data and scores
        setAopTemplateData(parsedData)
        setValidationScores(scores)

        // Update form data with parsed information
        setFormData({ 
          ...formData, 
          aopTemplateFile: file,
          aopTemplateFileName: file.name,
          aopTemplateUploaded: true,
          aopTemplateData: parsedData,
          validationScores: scores
        })

        console.log('AOP Template parsed successfully:', {
          fileName: file.name,
          totalRows: parsedData.totalRows,
          validationScore: scores.overallScore
        })
      } catch (error) {
        console.error('Error parsing AOP template:', error)
        setParseError(`Failed to parse AOP template: ${error instanceof Error ? error.message : 'Unknown error'}`)
      } finally {
        setIsParsing(false)
      }
    }
  }, [formData, setFormData])

  const onSupportingDrop = useCallback((acceptedFiles: File[]) => {
    setSupportingDocs([...supportingDocs, ...acceptedFiles])
    setFormData({ ...formData, supportingDocuments: [...supportingDocs, ...acceptedFiles] })
  }, [supportingDocs, formData, setFormData])

  const aopDropzone = useDropzone({
    onDrop: onAopTemplateDrop,
    accept: {
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxFiles: 1
  })

  const supportingDropzone = useDropzone({
    onDrop: onSupportingDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    multiple: true
  })

  return (
    <div className="space-y-6">
      {/* Info Alert */}
      <Alert className="border-blue-200 bg-blue-50/50">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertTitle className="text-blue-900">AOP Submissions Template Required</AlertTitle>
        <AlertDescription className="text-blue-800">
          Upload the standardized AOP Submissions Reporting template containing:
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li>Current Year Actuals (monthly)</li>
            <li>Current Year Budget (monthly)</li>
            <li>Prior Year Actuals (monthly)</li>
            <li>Prior Year Budget (monthly)</li>
          </ul>
          This file provides the historical baseline for AI analysis and validation.
        </AlertDescription>
      </Alert>

      {/* AOP Submissions Template Upload */}
      <Card className="border-blue-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-blue-600" />
            AOP Submissions Template (Required)
          </CardTitle>
          <CardDescription>
            Upload the completed AOP Submissions Reporting Excel template with your department's financial data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            {...aopDropzone.getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              aopDropzone.isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
            }`}
          >
            <input {...aopDropzone.getInputProps()} />
            {isParsing ? (
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="font-medium">Parsing AOP template...</span>
              </div>
            ) : aopTemplateFile ? (
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">{aopTemplateFile.name}</span>
                </div>
                {validationScores && (
                  <div className="text-sm text-gray-600">
                    <div className="flex justify-center gap-4">
                      <span>Overall Score: <strong>{validationScores.overallScore}/100</strong></span>
                      <span>Budget Accuracy: <strong>{validationScores.budgetAccuracy}/100</strong></span>
                      <span>Credibility: <strong>{validationScores.credibility}/100</strong></span>
                    </div>
                    {validationScores.warnings.length > 0 && (
                      <div className="mt-2 text-amber-600">
                        <strong>{validationScores.warnings.length}</strong> warnings, <strong>{validationScores.errors.length}</strong> errors
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div>
                <FileText className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600">Drag & drop Excel file here, or click to browse</p>
                <p className="text-xs text-gray-500 mt-2">Accepts: .xlsx, .xls files only</p>
              </div>
            )}
          </div>

          {parseError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Upload Error</AlertTitle>
              <AlertDescription>{parseError}</AlertDescription>
            </Alert>
          )}

          <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded">
            <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium mb-1">Template Requirements:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Must include "Report" sheet with P&L data</li>
                <li>Columns 7-19: Current Year Actuals (Feb-Jan)</li>
                <li>Columns 21-33: Current Year Budget (Feb-Jan)</li>
                <li>Columns 35-47: Prior Year Actuals (Feb-Jan)</li>
                <li>Columns 49-61: Prior Year Budget (Feb-Jan)</li>
              </ul>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.open('/AOP Submissions Reporting - Empty Test Template.xlsx', '_blank')}
          >
            <Download className="h-4 w-4 mr-2" />
            Download Empty Template
          </Button>

          {/* AOP Data Summary */}
          {aopTemplateData && validationScores && (
            <div className="mt-4 space-y-3">
              <div className="border-t pt-4">
                <h4 className="font-medium text-sm text-gray-700 mb-2">Parsed AOP Data Summary</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Total Rows:</span>
                    <span className="ml-2 font-medium">{aopTemplateData.totalRows}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Tables:</span>
                    <span className="ml-2 font-medium">4</span>
                  </div>
                </div>
              </div>

              {/* Validation Details */}
              <div className="border-t pt-4">
                <h4 className="font-medium text-sm text-gray-700 mb-2">Validation Results</h4>
                <div className="space-y-2">
                  {validationScores.warnings.length > 0 && (
                    <div>
                      <p className="text-sm text-amber-600 font-medium">Warnings ({validationScores.warnings.length}):</p>
                      <ul className="text-xs text-amber-600 ml-4 space-y-1">
                        {validationScores.warnings.slice(0, 3).map((warning, idx) => (
                          <li key={idx}>• {warning.message}</li>
                        ))}
                        {validationScores.warnings.length > 3 && (
                          <li>• ... and {validationScores.warnings.length - 3} more</li>
                        )}
                      </ul>
                    </div>
                  )}
                  
                  {validationScores.errors.length > 0 && (
                    <div>
                      <p className="text-sm text-red-600 font-medium">Errors ({validationScores.errors.length}):</p>
                      <ul className="text-xs text-red-600 ml-4 space-y-1">
                        {validationScores.errors.slice(0, 3).map((error, idx) => (
                          <li key={idx}>• {error.message}</li>
                        ))}
                        {validationScores.errors.length > 3 && (
                          <li>• ... and {validationScores.errors.length - 3} more</li>
                        )}
                      </ul>
                    </div>
                  )}

                  {validationScores.recommendations.length > 0 && (
                    <div>
                      <p className="text-sm text-blue-600 font-medium">Recommendations:</p>
                      <ul className="text-xs text-blue-600 ml-4 space-y-1">
                        {validationScores.recommendations.slice(0, 2).map((rec, idx) => (
                          <li key={idx}>• {rec}</li>
                        ))}
                        {validationScores.recommendations.length > 2 && (
                          <li>• ... and {validationScores.recommendations.length - 2} more</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Supporting Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-purple-600" />
            Supporting Documents & Context
          </CardTitle>
          <CardDescription>
            Upload contracts, presentations, or other supporting materials for AI analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            {...supportingDropzone.getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              supportingDropzone.isDragActive ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-purple-400'
            }`}
          >
            <input {...supportingDropzone.getInputProps()} />
            <FileText className="h-12 w-12 mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600">Drag & drop files here, or click to browse</p>
            <p className="text-xs text-gray-500 mt-2">Accepts: PDF, Word, Excel, Images (multiple files allowed)</p>
          </div>

          {supportingDocs.length > 0 && (
            <div className="mt-4 space-y-2">
              <h4 className="font-medium text-sm text-gray-700">Uploaded Files:</h4>
              {supportingDocs.map((doc, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  {doc.name}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

