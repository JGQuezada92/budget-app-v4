'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Sparkles, Plus, Trash2, Users, DollarSign, TrendingUp, TrendingDown, Info, CheckCircle2, AlertCircle, Brain, Zap } from 'lucide-react'

interface ResourcesSectionProps {
  formData: any
  setFormData: (data: any) => void
}

interface WorkforceRow {
  id: string
  role: string
  fy2026Current: string
  fy2027Planned: string
  hcChangeJustification: string
}

export default function ResourcesSection({ formData, setFormData }: ResourcesSectionProps) {
  // AI Strategy Text Fields
  const [aiStrategyFields, setAiStrategyFields] = useState({
    tasksAugmentedByAI: '',
    expectedProductivityImprovement: '',
    skillsDevelopmentNeeded: '',
    hcIncreasesJustificationResources: ''
  })

  // Workforce Planning Table
  const [workforceRows, setWorkforceRows] = useState<WorkforceRow[]>([
    {
      id: '1',
      role: 'Director',
      fy2026Current: '0',
      fy2027Planned: '0',
      hcChangeJustification: ''
    }
  ])


  // Calculate progress
  const requiredFieldsComplete = [
    aiStrategyFields.tasksAugmentedByAI.length > 0,
    aiStrategyFields.expectedProductivityImprovement.length > 0,
    aiStrategyFields.skillsDevelopmentNeeded.length > 0,
    workforceRows.length > 0
  ].filter(Boolean).length

  const totalHCIncrease = workforceRows.reduce((sum, row) => {
    const change = (parseFloat(row.fy2027Planned) || 0) - (parseFloat(row.fy2026Current) || 0)
    return sum + (change > 0 ? change : 0)
  }, 0)

  const hcJustificationRequired = totalHCIncrease > 0
  const progressPercentage = (requiredFieldsComplete / 4) * 100

  // Calculate totals
  const totalCurrentHC = workforceRows.reduce((sum, row) => sum + (parseFloat(row.fy2026Current) || 0), 0)
  const totalPlannedHC = workforceRows.reduce((sum, row) => sum + (parseFloat(row.fy2027Planned) || 0), 0)

  // Sync with formData
  useEffect(() => {
    setFormData({
      ...formData,
      aiEnabledWorkforce: {
        ...aiStrategyFields,
        workforceTable: workforceRows
      }
    })
  }, [aiStrategyFields, workforceRows])

  // Workforce table functions
  const addWorkforceRow = () => {
    setWorkforceRows([...workforceRows, {
      id: Date.now().toString(),
      role: '',
      fy2026Current: '0',
      fy2027Planned: '0',
      hcChangeJustification: ''
    }])
  }

  const removeWorkforceRow = (id: string) => {
    if (workforceRows.length > 1) {
      setWorkforceRows(workforceRows.filter(row => row.id !== id))
    }
  }

  const updateWorkforceRow = (id: string, field: keyof WorkforceRow, value: string) => {
    setWorkforceRows(workforceRows.map(row => row.id === id ? { ...row, [field]: value } : row))
  }

  return (
    <div className="space-y-8">
      {/* Progress Indicator */}
      <Card className="border-purple-200 dark:border-purple-900">
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`h-5 w-5 ${progressPercentage === 100 ? 'text-green-500' : 'text-muted-foreground'}`} />
                <span className="font-medium">Section Completion Progress</span>
              </div>
              <Badge variant={progressPercentage === 100 ? "default" : "secondary"} className={progressPercentage === 100 ? "bg-green-500" : ""}>
                {requiredFieldsComplete}/4 Required Sections
              </Badge>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <p className="text-xs text-muted-foreground">
              Complete all 4 required text sections and add at least 1 workforce planning row
            </p>
          </div>
        </CardContent>
      </Card>

      {/* FY27 Update Alert */}
      <Alert className="border-purple-200 bg-purple-50/50 dark:border-purple-900 dark:bg-purple-950/20">
        <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400" />
        <AlertTitle className="text-purple-900 dark:text-purple-100">
          FY27 Update: AI-Enabled Workforce Planning
        </AlertTitle>
        <AlertDescription className="text-purple-800 dark:text-purple-200">
          Section 5 now focuses on how AI augments your workforce. Describe AI adoption strategy, productivity gains, and cost-benefit analysis for all AI investments.
        </AlertDescription>
      </Alert>

      {/* WORKFORCE PLANNING */}
      <div className="space-y-6 mt-6">

      {/* PART 1: AI STRATEGY TEXT FIELDS */}
      <Card>
        <CardHeader className="bg-purple-50/50 dark:bg-purple-950/20">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-500" />
            AI-Enabled Workforce Planning (REQUIRED)
          </CardTitle>
          <CardDescription>
            Answer these 4 questions to describe your AI augmentation strategy
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* 1. Tasks Augmented by AI */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="tasksAugmentedByAI" className="text-base font-medium">
                1. Which tasks will be augmented/automated by AI? <span className="text-red-500">*</span>
              </Label>
              {aiStrategyFields.tasksAugmentedByAI.length > 0 ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <Textarea
              id="tasksAugmentedByAI"
              rows={5}
              placeholder="List specific tasks that AI will augment or automate. Example: 'Code review and debugging (GitHub Copilot), Report generation and data analysis (Claude), Customer inquiry routing (AI chatbot), Documentation creation (ChatGPT).'"
              value={aiStrategyFields.tasksAugmentedByAI}
              onChange={(e) => setAiStrategyFields({ ...aiStrategyFields, tasksAugmentedByAI: e.target.value })}
              className="border-purple-200 focus:border-purple-500"
              required
            />
            <div className="flex justify-end">
              <span className="text-xs text-muted-foreground">{aiStrategyFields.tasksAugmentedByAI.length} characters</span>
            </div>
          </div>

          {/* 2. Expected Productivity Improvement */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="expectedProductivityImprovement" className="text-base font-medium">
                2. Expected productivity improvement per FTE <span className="text-red-500">*</span>
              </Label>
              {aiStrategyFields.expectedProductivityImprovement.length > 0 ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <Textarea
              id="expectedProductivityImprovement"
              rows={4}
              placeholder="Quantify expected productivity gains. Example: '15% increase in output per engineer through AI-assisted coding, 20% reduction in data analysis time for analysts, 30% faster document processing for operations team.'"
              value={aiStrategyFields.expectedProductivityImprovement}
              onChange={(e) => setAiStrategyFields({ ...aiStrategyFields, expectedProductivityImprovement: e.target.value })}
              className="border-purple-200 focus:border-purple-500"
              required
            />
            <div className="flex justify-end">
              <span className="text-xs text-muted-foreground">{aiStrategyFields.expectedProductivityImprovement.length} characters</span>
            </div>
          </div>

          {/* 3. Skills Development Needed */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="skillsDevelopmentNeeded" className="text-base font-medium">
                3. Skills development needed to leverage AI effectively <span className="text-red-500">*</span>
              </Label>
              {aiStrategyFields.skillsDevelopmentNeeded.length > 0 ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
            <Textarea
              id="skillsDevelopmentNeeded"
              rows={4}
              placeholder="Describe training and skills needed. Example: 'AI prompt engineering training (40 hours), GitHub Copilot certification for all developers, Claude API integration workshop, Change management training for AI adoption.'"
              value={aiStrategyFields.skillsDevelopmentNeeded}
              onChange={(e) => setAiStrategyFields({ ...aiStrategyFields, skillsDevelopmentNeeded: e.target.value })}
              className="border-purple-200 focus:border-purple-500"
              required
            />
            <div className="flex justify-end">
              <span className="text-xs text-muted-foreground">{aiStrategyFields.skillsDevelopmentNeeded.length} characters</span>
            </div>
          </div>

          {/* 4. HC Increases Justification */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="hcIncreasesJustificationResources" className="text-base font-medium">
                4. Justification for any HC increases despite AI availability{hcJustificationRequired && <span className="text-red-500"> *</span>}
              </Label>
              {hcJustificationRequired && (
                aiStrategyFields.hcIncreasesJustificationResources.length > 0 ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <Badge variant="destructive" className="text-xs">Required - HC increase detected</Badge>
                )
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              If planning HC increases, explain why AI augmentation is insufficient
            </p>
            <Textarea
              id="hcIncreasesJustificationResources"
              rows={5}
              placeholder="Explain HC increases in context of AI. Example: 'While AI improves efficiency by 25%, business growth of 60% still requires additional headcount. AI enables each person to do more, but the absolute volume of work exceeds AI-augmented capacity.'"
              value={aiStrategyFields.hcIncreasesJustificationResources}
              onChange={(e) => setAiStrategyFields({ ...aiStrategyFields, hcIncreasesJustificationResources: e.target.value })}
              className="border-purple-200 focus:border-purple-500"
              required={hcJustificationRequired}
            />
            {hcJustificationRequired && !aiStrategyFields.hcIncreasesJustificationResources && (
              <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Justification required because planned HC ({totalPlannedHC}) exceeds current HC ({totalCurrentHC})
              </p>
            )}
            <div className="flex justify-end">
              <span className="text-xs text-muted-foreground">{aiStrategyFields.hcIncreasesJustificationResources.length} characters</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PART 2: WORKFORCE PLANNING TABLE */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Team Composition with AI Augmentation
          </CardTitle>
          <CardDescription>
            Detail how AI will augment each role in your team structure
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-purple-50 dark:bg-purple-950/30">
                  <TableHead className="min-w-[150px]">Role/Level</TableHead>
                  <TableHead className="min-w-[100px] text-center">FY 2026<br />Current HC</TableHead>
                  <TableHead className="min-w-[100px] text-center">FY 2027<br />Planned HC</TableHead>
                  <TableHead className="min-w-[80px] text-center bg-blue-100 dark:bg-blue-950">Change</TableHead>
                  <TableHead className="min-w-[250px]">HC Change Justification (AI Context)</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workforceRows.map((row, idx) => {
                  const current = parseFloat(row.fy2026Current) || 0
                  const planned = parseFloat(row.fy2027Planned) || 0
                  const change = planned - current
                  const changeColor = change > 0 ? 'text-green-600 dark:text-green-400' : change < 0 ? 'text-red-600 dark:text-red-400' : ''

                  return (
                    <TableRow key={row.id} className={idx % 2 === 0 ? 'bg-background' : 'bg-muted/20'}>
                      <TableCell>
                        <Input
                          value={row.role}
                          onChange={(e) => updateWorkforceRow(row.id, 'role', e.target.value)}
                          placeholder="e.g., Senior Engineer"
                          className="min-w-[140px]"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={row.fy2026Current}
                          onChange={(e) => updateWorkforceRow(row.id, 'fy2026Current', e.target.value)}
                          className="text-center"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={row.fy2027Planned}
                          onChange={(e) => updateWorkforceRow(row.id, 'fy2027Planned', e.target.value)}
                          className="text-center"
                        />
                      </TableCell>
                      <TableCell className="bg-blue-50/50 dark:bg-blue-950/20">
                        <div className={`text-center font-bold ${changeColor}`}>
                          {change > 0 && '+'}{change}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Textarea
                          value={row.hcChangeJustification}
                          onChange={(e) => updateWorkforceRow(row.id, 'hcChangeJustification', e.target.value)}
                          placeholder="Explain why this HC change is needed in the context of AI capabilities..."
                          rows={3}
                          className="min-w-[240px]"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeWorkforceRow(row.id)}
                          disabled={workforceRows.length === 1}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
                {/* Total Row */}
                <TableRow className="bg-purple-100 dark:bg-purple-950 font-bold">
                  <TableCell>TOTAL</TableCell>
                  <TableCell className="text-center">{totalCurrentHC}</TableCell>
                  <TableCell className="text-center">{totalPlannedHC}</TableCell>
                  <TableCell className={`text-center ${(totalPlannedHC - totalCurrentHC) > 0 ? 'text-green-600 dark:text-green-400' : (totalPlannedHC - totalCurrentHC) < 0 ? 'text-red-600 dark:text-red-400' : ''}`}>
                    {(totalPlannedHC - totalCurrentHC) > 0 && '+'}{totalPlannedHC - totalCurrentHC}
                  </TableCell>
                  <TableCell colSpan={2}></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <Button onClick={addWorkforceRow} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Role
          </Button>
        </CardContent>
      </Card>

      </div>
    </div>
  )
}
