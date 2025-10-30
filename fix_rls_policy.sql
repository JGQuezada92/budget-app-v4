-- Fix RLS Policy for Development
-- Allow inserts without user_id for testing

-- Drop existing policies
DROP POLICY IF EXISTS "Users can insert own submissions" ON aop_submissions;
DROP POLICY IF EXISTS "Users can view own submissions" ON aop_submissions;
DROP POLICY IF EXISTS "Users can update own submissions" ON aop_submissions;

-- Create new policies that allow inserts without user_id
CREATE POLICY "Allow insert submissions" ON aop_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow view submissions" ON aop_submissions
  FOR SELECT USING (true);

CREATE POLICY "Allow update submissions" ON aop_submissions
  FOR UPDATE USING (true);

-- Also fix related tables
DROP POLICY IF EXISTS "Users can access own template data" ON aop_template_data;
DROP POLICY IF EXISTS "Users can access own workforce planning" ON ai_workforce_planning;
DROP POLICY IF EXISTS "Users can access own workforce rows" ON workforce_rows;
DROP POLICY IF EXISTS "Users can access own validation results" ON validation_results;
DROP POLICY IF EXISTS "Users can access own analysis results" ON ai_analysis_results;
DROP POLICY IF EXISTS "Users can access own supporting documents" ON supporting_documents;

-- Create open policies for development
CREATE POLICY "Allow all template data" ON aop_template_data FOR ALL USING (true);
CREATE POLICY "Allow all workforce planning" ON ai_workforce_planning FOR ALL USING (true);
CREATE POLICY "Allow all workforce rows" ON workforce_rows FOR ALL USING (true);
CREATE POLICY "Allow all validation results" ON validation_results FOR ALL USING (true);
CREATE POLICY "Allow all analysis results" ON ai_analysis_results FOR ALL USING (true);
CREATE POLICY "Allow all supporting documents" ON supporting_documents FOR ALL USING (true);
