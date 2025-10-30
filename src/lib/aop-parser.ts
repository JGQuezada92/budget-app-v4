/**
 * AOP Template Parser
 * Parses the AOP Submissions Reporting Excel template
 */

import * as XLSX from 'xlsx'
import type { AOPTemplateData, AOPTableData, AOPDataRow } from '@/types/aop'

export function parseAOPTemplate(file: File): Promise<AOPTemplateData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result
        if (!data) {
          reject(new Error('Failed to read file'))
          return
        }

        const workbook = XLSX.read(data, { type: 'array' })
        const worksheet = workbook.Sheets['Report']
        
        if (!worksheet) {
          reject(new Error('Report sheet not found in Excel file'))
          return
        }

        // Parse the four tables from the template
        const currentYearActuals = parseTable(worksheet, 'Current Year Actuals', 2, 6) // B2:F6
        const currentYearBudget = parseTable(worksheet, 'Current Year Budget', 2, 8) // B8:F12
        const priorYearActuals = parseTable(worksheet, 'Prior Year Actuals', 2, 14) // B14:F18
        const priorYearBudget = parseTable(worksheet, 'Prior Year Budget', 2, 20) // B20:F24

        const aopData: AOPTemplateData = {
          currentYearActuals,
          currentYearBudget,
          priorYearActuals,
          priorYearBudget,
          fileName: file.name,
          uploadedAt: new Date().toISOString(),
          totalRows: currentYearActuals.totalRows + currentYearBudget.totalRows + 
                    priorYearActuals.totalRows + priorYearBudget.totalRows
        }

        resolve(aopData)
      } catch (error) {
        reject(new Error(`Failed to parse AOP template: ${error}`))
      }
    }

    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }

    reader.readAsArrayBuffer(file)
  })
}

function parseTable(worksheet: XLSX.WorkSheet, tableName: string, startRow: number, endRow: number): AOPTableData {
  const data: AOPDataRow[] = []
  
  for (let row = startRow; row <= endRow; row++) {
    const accountCode = getCellValue(worksheet, `A${row}`)
    const accountName = getCellValue(worksheet, `B${row}`)
    const currentYearActuals = getCellValue(worksheet, `C${row}`)
    const currentYearBudget = getCellValue(worksheet, `D${row}`)
    const priorYearActuals = getCellValue(worksheet, `E${row}`)
    const priorYearBudget = getCellValue(worksheet, `F${row}`)

    // Skip empty rows
    if (!accountCode && !accountName) {
      continue
    }

    const rowData: AOPDataRow = {
      id: `${tableName}-${row}`,
      accountCode: accountCode || '',
      accountName: accountName || '',
      currentYearActuals: parseNumber(currentYearActuals),
      currentYearBudget: parseNumber(currentYearBudget),
      priorYearActuals: parseNumber(priorYearActuals),
      priorYearBudget: parseNumber(priorYearBudget)
    }

    // Calculate variance and YoY change
    if (rowData.currentYearActuals !== 0 && rowData.currentYearBudget !== 0) {
      rowData.variance = ((rowData.currentYearActuals - rowData.currentYearBudget) / rowData.currentYearBudget) * 100
    }

    if (rowData.currentYearActuals !== 0 && rowData.priorYearActuals !== 0) {
      rowData.yoyChange = ((rowData.currentYearActuals - rowData.priorYearActuals) / rowData.priorYearActuals) * 100
    }

    data.push(rowData)
  }

  return {
    tableName,
    data,
    totalRows: data.length,
    hasData: data.length > 0
  }
}

function getCellValue(worksheet: XLSX.WorkSheet, cellAddress: string): unknown {
  const cell = worksheet[cellAddress]
  return cell ? cell.v : undefined
}

function parseNumber(value: unknown): number {
  if (typeof value === 'number') {
    return value
  }
  if (typeof value === 'string') {
    const parsed = parseFloat(value.replace(/[,$]/g, ''))
    return isNaN(parsed) ? 0 : parsed
  }
  return 0
}

export function validateAOPTemplate(data: AOPTemplateData): { isValid: boolean; errors: string[] } {
  const errors: string[] = []

  // Check if all tables have data
  const tables = [data.currentYearActuals, data.currentYearBudget, data.priorYearActuals, data.priorYearBudget]
  
  tables.forEach(table => {
    if (!table.hasData) {
      errors.push(`${table.tableName} table is empty`)
    }
  })

  // Check for reasonable data ranges
  tables.forEach(table => {
    table.data.forEach(row => {
      if (Math.abs(row.currentYearActuals) > 1000000000) { // 1 billion
        errors.push(`${table.tableName}: ${row.accountName} has unusually large current year actuals value`)
      }
      if (Math.abs(row.currentYearBudget) > 1000000000) {
        errors.push(`${table.tableName}: ${row.accountName} has unusually large current year budget value`)
      }
    })
  })

  return {
    isValid: errors.length === 0,
    errors
  }
}
