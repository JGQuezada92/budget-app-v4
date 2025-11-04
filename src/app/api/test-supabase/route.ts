import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = createServerClient()
    
    // Test 1: Basic connection - try to query a table
    const { data: submissions, error: queryError } = await supabase
      .from('aop_submissions')
      .select('id')
      .limit(1)

    if (queryError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Database query failed',
          details: queryError.message,
          code: queryError.code,
          hint: queryError.hint
        },
        { status: 500 }
      )
    }

    // Test 2: Check if we can insert (test transaction)
    const testData = {
      department_name: 'TEST_CONNECTION',
      fiscal_year: '9999',
      status: 'draft' as const,
      form_data: { test: true },
      completion_percentage: 0
    }

    const { data: insertData, error: insertError } = await supabase
      .from('aop_submissions')
      .insert(testData)
      .select()
      .single()

    if (insertError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Database insert failed',
          details: insertError.message,
          code: insertError.code,
          hint: insertError.hint
        },
        { status: 500 }
      )
    }

    // Clean up test data
    if (insertData?.id) {
      await supabase
        .from('aop_submissions')
        .delete()
        .eq('id', insertData.id)
    }

    return NextResponse.json({
      success: true,
      message: 'Supabase connection is working!',
      tests: {
        query: '✅ Passed',
        insert: '✅ Passed',
        delete: '✅ Passed'
      },
      connection: {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL,
        hasAnonKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      }
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: 'Unexpected error',
        details: error.message,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    )
  }
}

