# Budget App Form Changes Audit - FY27 Update

## Summary
This document tracks all structural changes made to the budget submission form to align with FY27 requirements and the new AOP template-based analysis approach.

---

## 1. Introduction Section (IntroductionSection.tsx)

### REMOVED Fields:
- ❌ **Headcount (Previous Year)** - Input field for FTE count
- ❌ **Headcount (Next Year)** - Input field for projected FTE count  
- ❌ **FY2026 Costs** - Previous year cost input
- ❌ **FY2027 Costs** - Current year cost input

### KEPT Fields:
- ✅ Department Name
- ✅ Budget Owner
- ✅ Fiscal Year (dropdown)
- ✅ Priority Level (dropdown)
- ✅ Executive Summary (textarea)
- ✅ AI Strategy Overview (textarea)

### Rationale:
Headcount and cost data are now sourced from the AOP template upload, which provides more detailed monthly breakdowns and historical context.

---

## 2. Resources Section (ResourcesSection.tsx)

### MAJOR STRUCTURAL CHANGES:

#### A. Removed Tabs - Now Single Section
**Before:** 3 tabs (Workforce Planning, Resource Allocation, HC Justification)
**After:** Single page with only Workforce Planning content

#### B. Workforce Planning Table - SIMPLIFIED
**Removed Columns:**
- ❌ AI Tools Leveraged
- ❌ Tasks Augmented/Automated  
- ❌ Expected Productivity Gains
- ❌ Skills/Development Required
- ❌ AI Augmentation Strategy (textarea)

**Added Column:**
- ✅ **HC Change Justification (AI Context)** - Single textarea explaining HC changes in context of AI capabilities

**Kept Columns:**
- ✅ Role/Level
- ✅ FY 2026 Current HC
- ✅ FY 2027 Planned HC
- ✅ Change (calculated)
- ✅ Actions (delete button)

**Total Columns:** Reduced from 10 to 6

#### C. Completely Removed Sections:
- ❌ **Non-Headcount Fixed and Variable Costs** table
- ❌ **AI Cost-Benefit Analysis** table
- ❌ **Resource Allocation Tab** (Baseline & Incremental FTE allocation by month/initiative)
- ❌ **HC Justification Tab** (separate justification forms)

#### D. Kept Sections:
- ✅ AI-Enabled Workforce Planning (4 text fields - REQUIRED)
  - Tasks Augmented by AI
  - Expected Productivity Improvement
  - Skills Development Needed  
  - HC Increases Justification (if applicable)
- ✅ Team Composition with AI Augmentation (simplified table)

### Rationale:
- **Consolidation:** HC justification now happens directly in the table row context
- **Simplification:** Removed redundant qualitative inputs in favor of focused justification field
- **Data Source Shift:** Cost data and detailed financials come from AOP template
- **Resource Allocation:** Moved to separate system or not needed with AOP template

---

## 3. File Uploads Section (FileUploadsSection.tsx)

### MAJOR RESTRUCTURING:

**Before:**
- Historical Financial Data upload (CSV/Excel)
- Budget Financial Data upload (CSV/Excel)
- Supporting Documents upload (multiple files)

**After:**
- **AOP Submissions Template** upload (Excel only) - REQUIRED
- Supporting Documents upload (multiple files)

### AOP Template Structure:
The single Excel template contains 4 data tables:
1. **Current Year Actuals** (Columns 7-19: Feb'25-Jan'26)
2. **Current Year Budget** (Columns 21-33: Feb'25-Jan'26)
3. **Prior Year Actuals** (Columns 35-47: Feb'24-Jan'25)
4. **Prior Year Budget** (Columns 49-61: Feb'24-Jan'25)

### Features Added:
- ✅ Info alert explaining template requirements
- ✅ Template requirements checklist
- ✅ Download Empty Template button
- ✅ Excel-only validation (no CSV)

### Rationale:
- **Standardization:** All financial data uses same template format
- **Historical Analysis:** 4-table structure enables AI to validate against track record
- **Credibility Scoring:** Compare actuals vs budgets to assess estimation accuracy

---

## 4. Database Schema Changes Required

### New Fields Needed:

#### submissions table:
```sql
-- File uploads
aop_template_file TEXT                    -- S3/Supabase storage path
aop_template_file_name TEXT               -- Original filename
aop_template_uploaded BOOLEAN DEFAULT FALSE
aop_template_upload_date TIMESTAMPTZ

-- Remove old fields
DROP COLUMN IF EXISTS historical_data_file;
DROP COLUMN IF EXISTS budget_data_file;
DROP COLUMN IF EXISTS headcount_prev_year;
DROP COLUMN IF EXISTS headcount_next_year;
DROP COLUMN IF EXISTS costs_prev_year;
DROP COLUMN IF EXISTS costs_next_year;
```

#### ai_enabled_workforce table (updated):
```sql
-- Simplified structure
CREATE TABLE ai_enabled_workforce (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID REFERENCES submissions(id),
  tasks_augmented_by_ai TEXT,
  expected_productivity_improvement TEXT,
  skills_development_needed TEXT,
  hc_increases_justification_resources TEXT,
  workforce_table JSONB,  -- Simplified structure
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- workforce_table JSONB structure:
[{
  "id": "string",
  "role": "string",
  "fy2026Current": "string",
  "fy2027Planned": "string",
  "hcChangeJustification": "string"
}]
```

#### Remove tables (no longer needed):
```sql
DROP TABLE IF EXISTS resource_allocation;
DROP TABLE IF EXISTS hc_justification;
DROP TABLE IF EXISTS non_headcount_costs;
DROP TABLE IF EXISTS ai_cost_benefit;
```

#### New table for parsed AOP data:
```sql
CREATE TABLE aop_financial_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID REFERENCES submissions(id),
  
  -- Metadata
  fiscal_year TEXT,
  department TEXT,
  
  -- Raw data (could be JSONB with full monthly breakdown)
  current_year_actuals JSONB,     -- {account: {feb: X, mar: X, ...}}
  current_year_budget JSONB,
  prior_year_actuals JSONB,
  prior_year_budget JSONB,
  
  -- AI Analysis Results
  budget_accuracy_score DECIMAL(5,2),  -- % accuracy
  yoy_growth_rate DECIMAL(5,2),        -- Year over year
  variance_patterns JSONB,             -- Detailed variance by account
  credibility_score DECIMAL(5,2),      -- Overall estimation credibility
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 5. Form Data Structure Changes

### TypeScript Interface Updates Needed:

```typescript
// src/types/submission.ts

interface Submission {
  // ... existing fields ...
  
  // REMOVED:
  // headcountPrevYear?: string
  // headcountNextYear?: string
  // costsPrevYear?: string
  // costsNextYear?: string
  // historicalData?: any
  // budgetData?: any
  
  // ADDED/UPDATED:
  aopTemplateFile?: File
  aopTemplateFileName?: string
  aopTemplateUploaded?: boolean
  
  // Updated structure
  aiEnabledWorkforce?: {
    tasksAugmentedByAI: string
    expectedProductivityImprovement: string
    skillsDevelopmentNeeded: string
    hcIncreasesJustificationResources: string
    workforceTable: WorkforceRow[]
  }
  
  // REMOVED:
  // resourceAllocation?
  // hcJustification?
  // nonHeadcountCosts?
  // aiCostBenefitAnalysis?
}

interface WorkforceRow {
  id: string
  role: string
  fy2026Current: string
  fy2027Planned: string
  hcChangeJustification: string  // NEW single field
  
  // REMOVED:
  // aiToolsLeveraged
  // tasksAugmented
  // productivityGains
  // skillsRequired
  // aiAugmentationStrategy
}
```

---

## 6. Validation Logic Updates

### Required Field Updates:

**Introduction:**
- ✅ Department Name (unchanged)
- ✅ Budget Owner (unchanged)
- ✅ Fiscal Year (unchanged)
- ✅ Executive Summary (unchanged)
- ✅ AI Strategy Overview (unchanged)
- ❌ Remove: Headcount fields validation
- ❌ Remove: Cost fields validation

**Resources:**
- ✅ All 4 AI strategy text fields (unchanged)
- ✅ At least 1 workforce row (unchanged)
- ❌ Remove: Resource allocation validation
- ❌ Remove: HC justification separate validation (now in table)

**File Uploads:**
- ✅ AOP Template file (NEW - REQUIRED)
- ✅ Supporting docs (optional, unchanged)
- ❌ Remove: Historical file validation
- ❌ Remove: Budget file validation

---

## 7. Components Unaffected (No Changes)

- ✅ **InitiativesSection.tsx** - No changes
- ✅ **MetricsSection.tsx** - No changes
- ✅ **PriorYearSection.tsx** - No changes
- ✅ **AppendixFAQSection.tsx** - No changes

---

## 8. AI Analyst Changes Required (Phase 3)

### New Analysis Dimensions Needed:

1. **Budget Accuracy Scoring**
   - Compare actuals vs budgets (both years)
   - Calculate variance percentages
   - Identify systematic over/under estimation

2. **Track Record Analysis**
   - Year-over-year trends
   - Historical execution capability
   - Prior promises vs delivery

3. **Feasibility Assessment**
   - Cross-reference proposed changes with historical patterns
   - Challenge unrealistic claims with data
   - Provide confidence scores

4. **Pattern Recognition**
   - Seasonality patterns
   - Cost trajectory analysis
   - Category-specific trends

### Implementation Locations:
- `src/lib/ai-analyst.ts` - Core analysis logic
- `src/lib/aop-parser.ts` - NEW: Parse 4-table structure
- `src/lib/validation-patterns.ts` - NEW: Validation algorithms

---

## Summary Statistics

### Form Complexity Reduction:
- **Fields Removed:** 15+ input fields
- **Tables Removed:** 4 complete data tables
- **Tabs Removed:** 2 major tabs (Resource Allocation, HC Justification)
- **Columns Removed:** 5 columns from workforce table

### New Capabilities Added:
- **Historical Analysis:** 4-table AOP template
- **Credibility Scoring:** Track record-based validation
- **Simplified UX:** Focus on narrative + financial truth

### Development Impact:
- Database schema updates required
- TypeScript interfaces need updating
- AI analyst needs enhancement
- Validation logic needs updating

---

**Document Status:** Complete
**Last Updated:** {{ current_date }}
**Phase:** 2 - Audit & Schema Design

