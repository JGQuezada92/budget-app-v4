-- ============================================
-- COMPLETE CLEAN SUPABASE SCHEMA
-- AOP Budget App - All Tables and Relationships
-- ============================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. DROP ALL EXISTING TABLES (if they exist)
-- ============================================

DROP TABLE IF EXISTS validation_results CASCADE;
DROP TABLE IF EXISTS ai_analysis_results CASCADE;
DROP TABLE IF EXISTS aop_template_data CASCADE;
DROP TABLE IF EXISTS workforce_rows CASCADE;
DROP TABLE IF EXISTS ai_workforce_planning CASCADE;
DROP TABLE IF EXISTS supporting_documents CASCADE;
DROP TABLE IF EXISTS aop_submissions CASCADE;

-- ============================================
-- 2. MAIN SUBMISSIONS TABLE
-- ============================================

CREATE TABLE aop_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  department_name VARCHAR(255) NOT NULL,
  fiscal_year VARCHAR(10) NOT NULL,
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'under_review', 'approved', 'rejected')),
  submitted_at TIMESTAMP WITH TIME ZONE,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id),
  
  -- Introduction Section
  department_head VARCHAR(255),
  team_description TEXT,
  responsibilities TEXT,
  team_tenets TEXT,
  team_count INTEGER,
  ai_strategy_overview TEXT,
  
  -- AOP Template Data
  aop_template_file_url TEXT,
  aop_template_file_name VARCHAR(255),
  aop_template_uploaded BOOLEAN DEFAULT FALSE,
  aop_template_data JSONB,
  
  -- Validation Scores
  budget_accuracy_score INTEGER CHECK (budget_accuracy_score >= 0 AND budget_accuracy_score <= 100),
  credibility_score INTEGER CHECK (credibility_score >= 0 AND credibility_score <= 100),
  feasibility_score INTEGER CHECK (feasibility_score >= 0 AND feasibility_score <= 100),
  data_completeness_score INTEGER CHECK (data_completeness_score >= 0 AND data_completeness_score <= 100),
  overall_validation_score INTEGER CHECK (overall_validation_score >= 0 AND overall_validation_score <= 100),
  
  -- Form Data (JSONB for flexibility)
  form_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  
  -- Metadata
  completion_percentage INTEGER DEFAULT 0 CHECK (completion_percentage >= 0 AND completion_percentage <= 100),
  ai_readiness_score INTEGER CHECK (ai_readiness_score >= 0 AND ai_readiness_score <= 100),
  confidence_score INTEGER CHECK (confidence_score >= 0 AND confidence_score <= 100)
);

-- ============================================
-- 3. AOP TEMPLATE DATA TABLE
-- ============================================

CREATE TABLE aop_template_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID NOT NULL REFERENCES aop_submissions(id) ON DELETE CASCADE,
  
  table_type VARCHAR(50) NOT NULL CHECK (table_type IN ('current_year_actuals', 'current_year_budget', 'prior_year_actuals', 'prior_year_budget')),
  
  -- Row data
  account_code VARCHAR(100),
  account_name VARCHAR(255),
  line_item VARCHAR(255),
  category VARCHAR(100),
  
  -- Monthly data (Feb-Jan)
  february DECIMAL(15, 2) DEFAULT 0,
  march DECIMAL(15, 2) DEFAULT 0,
  april DECIMAL(15, 2) DEFAULT 0,
  may DECIMAL(15, 2) DEFAULT 0,
  june DECIMAL(15, 2) DEFAULT 0,
  july DECIMAL(15, 2) DEFAULT 0,
  august DECIMAL(15, 2) DEFAULT 0,
  september DECIMAL(15, 2) DEFAULT 0,
  october DECIMAL(15, 2) DEFAULT 0,
  november DECIMAL(15, 2) DEFAULT 0,
  december DECIMAL(15, 2) DEFAULT 0,
  january DECIMAL(15, 2) DEFAULT 0,
  
  -- Calculated fields
  total DECIMAL(15, 2) DEFAULT 0,
  yoy_change DECIMAL(10, 2),
  variance DECIMAL(15, 2),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 4. AI WORKFORCE PLANNING TABLE
-- ============================================

CREATE TABLE ai_workforce_planning (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID NOT NULL REFERENCES aop_submissions(id) ON DELETE CASCADE,
  
  -- AI Strategy Fields
  tasks_augmented_by_ai TEXT,
  expected_productivity_improvement TEXT,
  skills_development_needed TEXT,
  hc_increases_justification_resources TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. WORKFORCE ROWS TABLE
-- ============================================

CREATE TABLE workforce_rows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workforce_planning_id UUID NOT NULL REFERENCES ai_workforce_planning(id) ON DELETE CASCADE,
  
  role VARCHAR(255) NOT NULL,
  fy2026_current DECIMAL(10, 2) DEFAULT 0,
  fy2027_planned DECIMAL(10, 2) DEFAULT 0,
  hc_change_justification TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 6. VALIDATION RESULTS TABLE
-- ============================================

CREATE TABLE validation_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID NOT NULL REFERENCES aop_submissions(id) ON DELETE CASCADE,
  
  validation_type VARCHAR(50) NOT NULL CHECK (validation_type IN ('error', 'warning')),
  error_type VARCHAR(50) CHECK (error_type IN ('missing_data', 'format_error', 'calculation_error', 'structure_error', 'anomaly', 'variance', 'trend')),
  message TEXT NOT NULL,
  location VARCHAR(255),
  recommendation TEXT,
  
  severity VARCHAR(20) DEFAULT 'warning' CHECK (severity IN ('error', 'warning')),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 7. AI ANALYSIS RESULTS TABLE
-- ============================================

CREATE TABLE ai_analysis_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID NOT NULL REFERENCES aop_submissions(id) ON DELETE CASCADE,
  
  summary TEXT,
  ai_readiness_score INTEGER CHECK (ai_readiness_score >= 0 AND ai_readiness_score <= 100),
  confidence_score INTEGER CHECK (confidence_score >= 0 AND confidence_score <= 100),
  
  -- Validation scores from AOP template
  budget_accuracy INTEGER CHECK (budget_accuracy >= 0 AND budget_accuracy <= 100),
  credibility INTEGER CHECK (credibility >= 0 AND credibility <= 100),
  feasibility INTEGER CHECK (feasibility >= 0 AND feasibility <= 100),
  
  -- Analysis results (stored as JSONB for flexibility)
  insights JSONB DEFAULT '[]'::jsonb,
  recommendations JSONB DEFAULT '[]'::jsonb,
  risks JSONB DEFAULT '[]'::jsonb,
  opportunities JSONB DEFAULT '[]'::jsonb,
  kpi_suggestions JSONB DEFAULT '[]'::jsonb,
  validation_warnings JSONB DEFAULT '[]'::jsonb,
  
  analyzed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 8. SUPPORTING DOCUMENTS TABLE
-- ============================================

CREATE TABLE supporting_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  submission_id UUID NOT NULL REFERENCES aop_submissions(id) ON DELETE CASCADE,
  
  file_name VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(50),
  description TEXT,
  
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 9. INDEXES FOR PERFORMANCE
-- ============================================

-- AOP Submissions indexes
CREATE INDEX idx_aop_submissions_department ON aop_submissions(department_name);
CREATE INDEX idx_aop_submissions_fiscal_year ON aop_submissions(fiscal_year);
CREATE INDEX idx_aop_submissions_status ON aop_submissions(status);
CREATE INDEX idx_aop_submissions_user_id ON aop_submissions(user_id);
CREATE INDEX idx_aop_submissions_created_at ON aop_submissions(created_at);

-- AOP Template Data indexes
CREATE INDEX idx_aop_template_data_submission ON aop_template_data(submission_id);
CREATE INDEX idx_aop_template_data_table_type ON aop_template_data(table_type);
CREATE INDEX idx_aop_template_data_account_code ON aop_template_data(account_code);

-- Workforce Planning indexes
CREATE INDEX idx_workforce_planning_submission ON ai_workforce_planning(submission_id);
CREATE INDEX idx_workforce_rows_planning_id ON workforce_rows(workforce_planning_id);

-- Validation Results indexes
CREATE INDEX idx_validation_results_submission ON validation_results(submission_id);
CREATE INDEX idx_validation_results_type ON validation_results(validation_type);

-- AI Analysis Results indexes
CREATE INDEX idx_ai_analysis_submission ON ai_analysis_results(submission_id);
CREATE INDEX idx_ai_analysis_analyzed_at ON ai_analysis_results(analyzed_at);

-- Supporting Documents indexes
CREATE INDEX idx_supporting_docs_submission ON supporting_documents(submission_id);

-- ============================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE aop_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE aop_template_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_workforce_planning ENABLE ROW LEVEL SECURITY;
ALTER TABLE workforce_rows ENABLE ROW LEVEL SECURITY;
ALTER TABLE validation_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_analysis_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE supporting_documents ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own submissions
CREATE POLICY "Users can view own submissions" ON aop_submissions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own submissions" ON aop_submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own submissions" ON aop_submissions
  FOR UPDATE USING (auth.uid() = user_id);

-- Policy: Related tables inherit submission access
CREATE POLICY "Users can access own template data" ON aop_template_data
  FOR ALL USING (
    submission_id IN (SELECT id FROM aop_submissions WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can access own workforce planning" ON ai_workforce_planning
  FOR ALL USING (
    submission_id IN (SELECT id FROM aop_submissions WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can access own workforce rows" ON workforce_rows
  FOR ALL USING (
    workforce_planning_id IN (
      SELECT id FROM ai_workforce_planning 
      WHERE submission_id IN (SELECT id FROM aop_submissions WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "Users can access own validation results" ON validation_results
  FOR ALL USING (
    submission_id IN (SELECT id FROM aop_submissions WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can access own analysis results" ON ai_analysis_results
  FOR ALL USING (
    submission_id IN (SELECT id FROM aop_submissions WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can access own supporting documents" ON supporting_documents
  FOR ALL USING (
    submission_id IN (SELECT id FROM aop_submissions WHERE user_id = auth.uid())
  );

-- ============================================
-- 11. HELPER VIEWS FOR REPORTING
-- ============================================

CREATE OR REPLACE VIEW v_submission_summary AS
SELECT 
  s.id,
  s.department_name,
  s.fiscal_year,
  s.status,
  s.submitted_at,
  s.completion_percentage,
  s.budget_accuracy_score,
  s.credibility_score,
  s.feasibility_score,
  s.overall_validation_score,
  s.ai_readiness_score,
  s.confidence_score,
  COUNT(DISTINCT wr.id) as workforce_rows_count,
  SUM(wr.fy2027_planned) as total_planned_hc,
  SUM(wr.fy2026_current) as total_current_hc,
  COUNT(DISTINCT sd.id) as supporting_docs_count,
  s.created_at
FROM aop_submissions s
LEFT JOIN ai_workforce_planning awp ON awp.submission_id = s.id
LEFT JOIN workforce_rows wr ON wr.workforce_planning_id = awp.id
LEFT JOIN supporting_documents sd ON sd.submission_id = s.id
GROUP BY s.id;

-- ============================================
-- SCHEMA COMPLETE
-- ============================================

-- Verify tables were created
SELECT 
  schemaname,
  tablename,
  tableowner
FROM pg_tables 
WHERE schemaname = 'public' 
  AND (tablename LIKE 'aop_%' 
  OR tablename LIKE 'ai_%' 
  OR tablename LIKE 'workforce_%' 
  OR tablename LIKE 'validation_%' 
  OR tablename LIKE 'supporting_%')
ORDER BY tablename;
