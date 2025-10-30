'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Upload, FileText, CheckCircle, AlertCircle, Info, Download } from 'lucide-react'
import Papa from 'papaparse'

interface Props {
  formData: any
  setFormData: (data: any) => void
}

export default function FileUploadsSection({ formData, setFormData }: Props) {
  const [aopTemplateFile, setAopTemplateFile] = useState<File | null>(null)
  const [supportingDocs, setSupportingDocs] = useState<File[]>([])
  const [parseError, setParseError] = useState<string | null>(null)

  const onAopTemplateDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      setAopTemplateFile(file)
      setParseError(null)

      // Store the file for later processing
      // The actual Excel parsing will happen server-side for the 4-table structure
      setFormData({ 
        ...formData, 
        aopTemplateFile: file,
        aopTemplateFileName: file.name,
        aopTemplateUploaded: true
      })

      console.log('AOP Template uploaded:', file.name)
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
            {aopTemplateFile ? (
              <div className="flex items-center justify-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">{aopTemplateFile.name}</span>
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

