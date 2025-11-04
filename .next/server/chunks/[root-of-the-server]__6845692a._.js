module.exports = [
"[project]/.next-internal/server/app/api/analyze/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/prompt-framework.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Dynamic Prompt Framework Management
 * Allows users to customize the AI analysis framework through Settings
 */ __turbopack_context__.s([
    "DEFAULT_FRAMEWORK",
    ()=>DEFAULT_FRAMEWORK,
    "getFrameworkSummary",
    ()=>getFrameworkSummary,
    "loadFramework",
    ()=>loadFramework,
    "resetFramework",
    ()=>resetFramework,
    "saveFramework",
    ()=>saveFramework
]);
const DEFAULT_FRAMEWORK = {
    dimensions: {
        quantitative: {
            name: "Quantitative Financial Analysis",
            description: "Analyze numerical data, budgets, and financial metrics",
            instructions: [
                "Perform variance analysis between historical actuals and planned budget",
                "Identify trends, anomalies, and patterns in spending/revenue",
                "Assess budget feasibility and realism based on historical performance",
                "Calculate year-over-year growth rates and evaluate reasonableness",
                "Analyze cost structure and efficiency ratios",
                "Flag any concerning variances or unrealistic projections"
            ],
            weight: 30
        },
        qualitative: {
            name: "Qualitative Narrative Analysis",
            description: "Evaluate strategic thinking, AI strategy, and narrative quality",
            instructions: [
                "Assess strategic alignment and logical consistency",
                "Evaluate depth of thinking in strategic responses",
                "Review AI strategy comprehensiveness and realism",
                "Analyze context and reasoning behind budget requests",
                "Evaluate quality of prior year learnings",
                "Assess leadership's understanding of AI opportunities"
            ],
            weight: 40
        },
        kpiEvaluation: {
            name: "KPI Evaluation & Enhancement",
            description: "Assess whether departments are tracking the right metrics",
            instructions: [
                "Evaluate if these are the OPTIMAL KPIs for the department's function",
                "Determine if KPIs are leading indicators or lagging indicators",
                "Assess whether targets are realistic given AI augmentation plans",
                "Recommend department-specific KPIs for better performance tracking",
                "Suggest industry-standard benchmarks relevant to the function",
                "Evaluate balance between output metrics and efficiency metrics",
                "Check if AI metrics actually measure AI impact (not just usage)",
                "Consider what metrics are standard for this department across industries"
            ],
            weight: 30
        }
    },
    focusAreas: [
        {
            name: "AI Strategy Evaluation",
            description: "Assess the quality and realism of the department's AI strategy",
            evaluationCriteria: [
                "Is the AI strategy comprehensive, specific, and realistic for this function?",
                "Are AI tool selections appropriate for department's stated goals?",
                "Are productivity gain estimates realistic? (typical range: 15-30% for AI augmentation)",
                "Is AI adoption % target achievable given current maturity?",
                "Does strategy show understanding of AI limitations?",
                "Are the AI tools mentioned relevant to department workflows?"
            ],
            enabled: true
        },
        {
            name: "AI-Enabled Workforce Planning",
            description: "Evaluate how AI impacts headcount and workforce plans",
            evaluationCriteria: [
                "Review HC increase requests vs. AI augmentation claims",
                "Flag HC increases that aren't justified given AI availability",
                "Validate HC reductions have clear AI compensation plans",
                "Assess if skills development plans align with AI tools mentioned",
                "Check if workforce planning shows thoughtful role-by-role AI integration"
            ],
            enabled: true
        },
        {
            name: "AI Cost-Benefit Analysis",
            description: "Validate the ROI and financial logic of AI investments",
            evaluationCriteria: [
                "Evaluate ROI on AI tool investments - are benefits > costs?",
                "Check if payback periods are realistic (typically 6-18 months)",
                "Compare AI costs vs. expected savings/benefits for reasonableness",
                "Flag if AI spending seems insufficient given ambitious stated strategy",
                "Assess if department is over-investing in AI without clear ROI"
            ],
            enabled: true
        },
        {
            name: "Historical Performance Context",
            description: "Use prior year performance to assess FY27 realism",
            evaluationCriteria: [
                "How did department perform vs. prior year targets?",
                "Were AI adoption barriers mentioned and addressed?",
                "Are FY27 targets realistic given FY26 actual performance?",
                "Do prior year learnings inform FY27 strategy?",
                "Is there evidence of learning from mistakes?"
            ],
            enabled: true
        },
        {
            name: "Strategic Thinking Quality",
            description: "Assess depth and quality of strategic responses",
            evaluationCriteria: [
                "Quality of 'biggest needle mover' response",
                "Innovation and risk-taking in 'disruptive ideas'",
                "Competitive awareness from AI competitor analysis",
                "Resource allocation logic and trade-offs",
                "Depth of strategic thinking vs. surface-level responses"
            ],
            enabled: true
        }
    ],
    principles: [
        "Be SPECIFIC - Reference actual numbers, percentages, and dollar amounts from the submission",
        "Be ACTIONABLE - Every recommendation should be implementable",
        "Be BALANCED - Acknowledge both strengths and concerns",
        "Be DATA-DRIVEN - Ground insights in quantitative and qualitative evidence",
        "Be REALISTIC - Consider typical AI productivity gains (15-30%), not science fiction",
        "CROSS-REFERENCE - Connect financial data, narrative explanations, and strategic claims",
        "FLAG INCONSISTENCIES - Note when claims don't match data or seem unrealistic",
        "USE ACTUAL DATA ONLY - Analyze only what was submitted, don't invent data",
        "DEPARTMENT-SPECIFIC - Tailor all analysis to the specific department's function",
        "CITE SOURCES - Reference exact metric names and initiative names from submission"
    ],
    outputStructure: [
        {
            field: "summary",
            format: "string",
            description: "2-3 paragraph executive summary covering overall budget feasibility, key concerns/strengths, AI readiness, and primary recommendation",
            minCount: 1,
            maxCount: 1
        },
        {
            field: "insights",
            format: "array<{title, description}>",
            description: "Critical findings across all three dimensions (financial, strategic, AI)",
            minCount: 5,
            maxCount: 7
        },
        {
            field: "recommendations",
            format: "array<{title, description}>",
            description: "Specific, actionable advice with dollar amounts where possible",
            minCount: 5,
            maxCount: 7
        },
        {
            field: "risks",
            format: "array<{title, description}>",
            description: "Concerns and red flags (financial, AI adoption, execution, strategic)",
            minCount: 4,
            maxCount: 5
        },
        {
            field: "opportunities",
            format: "array<{title, description}>",
            description: "Areas for improvement (AI leverage, efficiency, innovation, cost optimization)",
            minCount: 3,
            maxCount: 4
        },
        {
            field: "kpiSuggestions",
            format: "array<{title, description, rationale}>",
            description: "Department-specific KPI enhancements with industry-standard alternatives",
            minCount: 3,
            maxCount: 4
        },
        {
            field: "aiReadinessScore",
            format: "number (0-100)",
            description: "Department's AI maturity score based on strategy quality, evidence of wins, and plan comprehensiveness",
            minCount: 1,
            maxCount: 1
        },
        {
            field: "confidenceScore",
            format: "number (0-100)",
            description: "Confidence in analysis based on data quality and completeness",
            minCount: 1,
            maxCount: 1
        }
    ],
    departmentGuidelines: {
        "Finance": [
            "Financial operations metrics (DSO, DPO, cash conversion cycle)",
            "Month-end close efficiency, reconciliation processes",
            "Budget variance analysis, forecast accuracy",
            "Compliance and audit readiness",
            "AI tools for financial analysis, reporting automation, reconciliation",
            "FP&A productivity improvements"
        ],
        "Marketing": [
            "Customer acquisition cost (CAC), conversion rates",
            "Campaign performance metrics, ROI, ROAS",
            "Lead generation, pipeline contribution",
            "Brand awareness, engagement metrics",
            "AI tools for content creation, campaign optimization, audience targeting",
            "Marketing automation efficiency"
        ],
        "Human Resources": [
            "Time-to-hire, cost-per-hire",
            "Employee turnover, retention rates",
            "Onboarding completion, employee satisfaction",
            "Recruiting efficiency, offer acceptance rate",
            "AI tools for candidate screening, resume analysis, employee engagement",
            "HR process automation"
        ],
        "Sales": [
            "Pipeline velocity, win rate, deal size",
            "Sales cycle length, quota attainment",
            "Lead conversion, opportunity progression",
            "Customer retention, upsell/cross-sell rates",
            "AI tools for lead scoring, sales forecasting, CRM optimization",
            "Sales productivity per rep"
        ],
        "Operations": [
            "Process efficiency, cycle time reduction",
            "Quality metrics, defect rates, SLA compliance",
            "Resource utilization, capacity planning",
            "Supply chain metrics, inventory turnover",
            "AI tools for demand forecasting, process optimization, quality control",
            "Operational cost reduction"
        ],
        "Information Technology": [
            "Development velocity, deployment frequency",
            "System uptime, incident response time",
            "Code quality, technical debt metrics",
            "Feature delivery, sprint completion",
            "AI tools for code generation, testing, infrastructure automation",
            "Engineering productivity, DevOps efficiency"
        ]
    }
};
function loadFramework() {
    try {
        // Check if we're in browser environment
        if ("TURBOPACK compile-time truthy", 1) {
            return DEFAULT_FRAMEWORK;
        }
        //TURBOPACK unreachable
        ;
        const stored = undefined;
    } catch (error) {
        console.error('Error loading framework:', error);
    }
    return DEFAULT_FRAMEWORK;
}
function saveFramework(framework) {
    try {
        localStorage.setItem('aiAnalysisFramework', JSON.stringify(framework));
        console.log('✅ Framework saved successfully');
    } catch (error) {
        console.error('Error saving framework:', error);
        throw error;
    }
}
function resetFramework() {
    localStorage.removeItem('aiAnalysisFramework');
    return DEFAULT_FRAMEWORK;
}
function getFrameworkSummary(framework) {
    const enabledFocusAreas = framework.focusAreas.filter((fa)=>fa.enabled);
    return `
## Current AI Analysis Framework

### Analysis Dimensions
${Object.entries(framework.dimensions).map(([key, dim])=>`
**${dim.name}** (Weight: ${dim.weight}%)
${dim.description}
${dim.instructions.map((i)=>`- ${i}`).join('\n')}
`).join('\n')}

### Focus Areas (${enabledFocusAreas.length} enabled)
${enabledFocusAreas.map((fa)=>`
**${fa.name}**
${fa.description}
Evaluation Criteria:
${fa.evaluationCriteria.map((c)=>`- ${c}`).join('\n')}
`).join('\n')}

### Analysis Principles
${framework.principles.map((p)=>`- ${p}`).join('\n')}

### Output Structure
${framework.outputStructure.map((out)=>`- **${out.field}**: ${out.description}`).join('\n')}
`;
}
}),
"[project]/src/lib/prompt-builder.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Dynamic Prompt Builder
 * Constructs the AI analysis prompt using the customizable framework
 */ __turbopack_context__.s([
    "buildDynamicPrompt",
    ()=>buildDynamicPrompt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prompt-framework.ts [app-route] (ecmascript)");
;
function buildDynamicPrompt(request) {
    const framework = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadFramework"])();
    // Extract data from request
    const aiStrategyOverview = request.aopFormData.aiStrategyOverview || 'Not provided';
    const businessMetrics = request.aopFormData.businessMetrics || [];
    const aiPerformanceMetrics = request.aopFormData.aiPerformanceMetrics || [];
    const initiatives = request.aopFormData.initiatives || [];
    const aiWorkforce = request.aopFormData.aiEnabledWorkforce || {};
    const appendixFAQs = request.aopFormData.appendixFAQs || [];
    const teamDescription = request.aopFormData.teamDescription || 'Not provided';
    const responsibilities = request.aopFormData.responsibilities || 'Not provided';
    const departmentHead = request.aopFormData.departmentHead || 'Not provided';
    const aiToolsPiloted = request.aopFormData.aiToolsPiloted || 'Not provided';
    const aiKeyWins = request.aopFormData.aiKeyWins || 'Not provided';
    const aiMissesChallenges = request.aopFormData.aiMissesChallenges || 'Not provided';
    const aiMeasurableImpacts = request.aopFormData.aiMeasurableImpacts || 'Not provided';
    const performanceAnalysis = request.aopFormData.performanceAnalysis || 'Not provided';
    const priorYearOutcomes = request.aopFormData.priorYearOutcomes || 'Not provided';
    return `You are an expert FP&A (Financial Planning & Analysis) analyst with deep expertise in AI strategy and digital transformation, providing comprehensive budget analysis for the ${request.departmentName} department's FY${request.fiscalYear} AOP submission.

⚠️ CRITICAL INSTRUCTION: This analysis is for the ${request.departmentName} department. You MUST:
- Use ONLY the actual data, metrics, and initiatives from the ${request.departmentName} department provided below
- Tailor ALL analysis, insights, and recommendations specifically to the ${request.departmentName} function
- Reference the ACTUAL department name "${request.departmentName}" throughout your analysis
- Focus on KPIs and metrics relevant to ${request.departmentName}

═══════════════════════════════════════════════════════════════════════
ANALYSIS FRAMEWORK - ${Object.keys(framework.dimensions).length} DIMENSIONS
═══════════════════════════════════════════════════════════════════════

${buildDimensionsSection(framework, request)}

═══════════════════════════════════════════════════════════════════════
📋 DEPARTMENT-SPECIFIC SUBMISSION DATA
═══════════════════════════════════════════════════════════════════════

${buildSubmissionDataSection(request, {
        departmentHead,
        teamDescription,
        responsibilities,
        aiStrategyOverview,
        businessMetrics,
        aiPerformanceMetrics,
        performanceAnalysis,
        priorYearOutcomes,
        aiToolsPiloted,
        aiKeyWins,
        aiMeasurableImpacts,
        initiatives,
        aiWorkforce,
        appendixFAQs
    })}

${buildFocusAreasSection(framework, request)}

${buildDepartmentGuidelinesSection(framework, request)}

═══════════════════════════════════════════════════════════════════════
OUTPUT REQUIREMENTS
═══════════════════════════════════════════════════════════════════════

Provide comprehensive analysis with these EXACT sections:

${buildOutputRequirementsSection(framework, request)}

═══════════════════════════════════════════════════════════════════════
ANALYSIS PRINCIPLES
═══════════════════════════════════════════════════════════════════════

${framework.principles.map((p)=>`✓ ${p}`).join('\n')}

═══════════════════════════════════════════════════════════════════════
🔴 FINAL CRITICAL REMINDER 🔴
═══════════════════════════════════════════════════════════════════════

This is an analysis for ${request.departmentName} department. Your response MUST:
✅ Use only data from ${request.departmentName} department's actual submission
✅ Reference "${request.departmentName}" by name throughout the analysis
✅ Suggest KPIs appropriate for ${request.departmentName} function
✅ Tailor AI strategy feedback to ${request.departmentName} workflows
❌ DO NOT use examples from other department types
❌ DO NOT invent or assume data that wasn't submitted

🎯 DEPARTMENT BEING ANALYZED: ${request.departmentName}

📊 ACTUAL BUSINESS METRICS SUBMITTED:
${businessMetrics.length > 0 ? businessMetrics.map((m)=>`   • ${m.name || 'Unnamed metric'}`).join('\n') : '   • No business metrics submitted'}

🤖 ACTUAL AI PERFORMANCE METRICS SUBMITTED:
${aiPerformanceMetrics.length > 0 ? aiPerformanceMetrics.map((m)=>`   • ${m.name || 'Unnamed metric'}`).join('\n') : '   • No AI metrics submitted'}

🎯 ACTUAL INITIATIVES SUBMITTED:
${initiatives.length > 0 ? initiatives.map((i)=>`   • ${i.name || 'Unnamed initiative'}`).join('\n') : '   • No initiatives submitted'}

Format response as a JSON object with these exact keys: summary, insights, recommendations, risks, opportunities, kpiSuggestions, aiReadinessScore, confidenceScore

Each array element must follow the specified format. Be thorough but concise.`;
}
function buildDimensionsSection(framework, request) {
    return Object.entries(framework.dimensions).map(([key, dim])=>`
═══════════════════════════════════════════════════════════════════════
${dim.name.toUpperCase()} (Weight: ${dim.weight}%)
═══════════════════════════════════════════════════════════════════════

${dim.description}

REQUIRED ANALYSIS:
${dim.instructions.map((i)=>`- ${i}`).join('\n')}
`).join('\n');
}
function buildSubmissionDataSection(request, data) {
    return `
SECTION 1: DEPARTMENT INFORMATION
──────────────────────────────────
Department Name: ${request.departmentName}
Fiscal Year: FY${request.fiscalYear}
Department Head: ${data.departmentHead}

Team Description:
${data.teamDescription}

Responsibilities:
${data.responsibilities}

AI Strategy Overview:
${data.aiStrategyOverview}

SECTION 2: BUSINESS & AI PERFORMANCE METRICS
──────────────────────────────────────────────

📊 Business Metrics Submitted: ${data.businessMetrics.length} metrics
${data.businessMetrics.length > 0 ? data.businessMetrics.map((m, idx)=>`
${idx + 1}. ${m.name || 'Unnamed'}
   - FY2025 Actual: ${m.fy2025Actual || 'N/A'}
   - FY2025 Plan: ${m.fy2025Plan || 'N/A'}
   - FY2026 YTD Actual: ${m.fy2026YtdActual || 'N/A'}
   - FY2027 Plan: ${m.fy2027Plan || 'N/A'}
   - YOY %: ${m.yoyPercent || 'N/A'}%`).join('\n') : '   No business metrics submitted'}

🤖 AI Performance Metrics Submitted: ${data.aiPerformanceMetrics.length} metrics
${data.aiPerformanceMetrics.length > 0 ? data.aiPerformanceMetrics.map((m, idx)=>`
${idx + 1}. ${m.name || 'Unnamed'}
   - FY2025 Actual: ${m.fy2025Actual || 'N/A'}
   - FY2026 YTD: ${m.fy2026Ytd || 'N/A'}
   - FY2027 Target: ${m.fy2027Target || 'N/A'}
   - Expected Impact: ${m.expectedImpact || 'N/A'}`).join('\n') : '   No AI metrics submitted'}

SECTION 3: PRIOR YEAR PERFORMANCE (FY26)
─────────────────────────────────────────

Performance Analysis:
${data.performanceAnalysis}

Prior Year Outcomes:
${data.priorYearOutcomes}

AI Tools Piloted in FY26:
${data.aiToolsPiloted}

AI Key Wins:
${data.aiKeyWins}

AI Measurable Impacts:
${data.aiMeasurableImpacts}

SECTION 4: KEY INITIATIVES FOR FY27
────────────────────────────────────

Total Initiatives Submitted: ${data.initiatives.length}
${data.initiatives.length > 0 ? data.initiatives.map((init, idx)=>`
${idx + 1}. ${init.name || 'Unnamed Initiative'}
   Description: ${init.description || 'N/A'}
   AI Integration Plan: ${init.aiIntegrationPlan || 'N/A'}
   Total Cost: $${init.totalCost || 'N/A'}
   AI Cost Impact: ${init.aiCostImpact || 'N/A'}
   Type: ${init.isBaseline ? 'Baseline' : 'Incremental'}`).join('\n') : '   No initiatives submitted'}

SECTION 5: AI-ENABLED WORKFORCE PLANNING
─────────────────────────────────────────

Tasks Augmented by AI:
${data.aiWorkforce.tasksAugmentedByAI || 'Not provided'}

Expected Productivity Improvement:
${data.aiWorkforce.expectedProductivityImprovement || 'Not provided'}

Skills Development Needed:
${data.aiWorkforce.skillsDevelopmentNeeded || 'Not provided'}

HC Justification (if applicable):
${data.aiWorkforce.hcIncreasesJustificationResources || 'Not provided'}

Workforce Planning Table: ${data.aiWorkforce.workforceTable?.length || 0} roles defined
AI Cost-Benefit Analysis: ${data.aiWorkforce.aiCostBenefitAnalysis?.length || 0} entries

SECTION 7: STRATEGIC FAQ RESPONSES
───────────────────────────────────

${data.appendixFAQs.slice(0, 5).map((faq, idx)=>`Q${idx + 1}: ${faq.question}
A${idx + 1}: ${faq.answer || 'Not answered'}`).join('\n\n')}

HISTORICAL FINANCIAL DATA (Uploaded):
${request.historicalData.length > 0 ? JSON.stringify(request.historicalData, null, 2) : 'No historical data uploaded'}

BUDGET/FORECAST DATA (Uploaded):
${request.budgetData.length > 0 ? JSON.stringify(request.budgetData, null, 2) : 'No budget data uploaded'}
`;
}
function buildFocusAreasSection(framework, request) {
    const enabledFocusAreas = framework.focusAreas.filter((fa)=>fa.enabled);
    if (enabledFocusAreas.length === 0) {
        return '';
    }
    return `
═══════════════════════════════════════════════════════════════════════
SPECIFIC FOCUS AREAS FOR ${request.departmentName.toUpperCase()}
═══════════════════════════════════════════════════════════════════════

${enabledFocusAreas.map((fa, idx)=>`
${idx + 1}. ${fa.name.toUpperCase()}:
   ${fa.description}
   
   Evaluation Criteria:
${fa.evaluationCriteria.map((c)=>`   ✓ ${c}`).join('\n')}
`).join('\n')}
`;
}
function buildDepartmentGuidelinesSection(framework, request) {
    const guidelines = framework.departmentGuidelines[request.departmentName];
    if (!guidelines || guidelines.length === 0) {
        return `
═══════════════════════════════════════════════════════════════════════
📋 DEPARTMENT-SPECIFIC FOCUS
═══════════════════════════════════════════════════════════════════════

FOR ${request.departmentName.toUpperCase()} DEPARTMENT - Focus on:
   • Core operational metrics relevant to ${request.departmentName} function
   • Efficiency and productivity KPIs specific to ${request.departmentName}
   • AI tools appropriate for ${request.departmentName} workflows
   • Cost reduction and process improvement in ${request.departmentName} operations
   • Industry-standard metrics for ${request.departmentName} departments
`;
    }
    return `
═══════════════════════════════════════════════════════════════════════
📋 DEPARTMENT-SPECIFIC FOCUS
═══════════════════════════════════════════════════════════════════════

FOR ${request.departmentName.toUpperCase()} DEPARTMENT - Focus on:
${guidelines.map((g)=>`   • ${g}`).join('\n')}
`;
}
function buildOutputRequirementsSection(framework, request) {
    return framework.outputStructure.map((out)=>{
        const countInfo = out.minCount || out.maxCount ? ` (${out.minCount}-${out.maxCount} items)` : '';
        return `
${out.field}${countInfo}:
   ${out.description}
   Format: ${out.format}
`;
    }).join('\n');
}
}),
"[project]/src/lib/ai-analysis.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzeSubmission",
    ()=>analyzeSubmission,
    "buildAnalysisPrompt",
    ()=>buildAnalysisPrompt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__Anthropic__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/client.mjs [app-route] (ecmascript) <export Anthropic as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$builder$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prompt-builder.ts [app-route] (ecmascript)");
;
;
const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__Anthropic__as__default$3e$__["default"]({
    apiKey: process.env.ANTHROPIC_API_KEY
});
// Feature flag to use dynamic prompt system
const USE_DYNAMIC_PROMPTS = true;
async function analyzeSubmission(request) {
    // Development logging
    if ("TURBOPACK compile-time truthy", 1) {
        console.log('═══════════════════════════════════════════════════════════════');
        console.log('🔍 AI ANALYSIS REQUEST STARTED');
        console.log('═══════════════════════════════════════════════════════════════');
        console.log(`🏢 Department: ${request.departmentName}`);
        console.log(`📅 Fiscal Year: FY${request.fiscalYear}`);
        console.log(`📊 Business Metrics Count: ${request.aopFormData.businessMetrics?.length || 0}`);
        console.log(`   Business Metric Names: ${request.aopFormData.businessMetrics?.map((m)=>m.name || m.metricName || 'Unnamed').join(', ') || 'None'}`);
        console.log(`🤖 AI Metrics Count: ${request.aopFormData.aiPerformanceMetrics?.length || 0}`);
        console.log(`   AI Metric Names: ${request.aopFormData.aiPerformanceMetrics?.map((m)=>m.name || m.metricName || 'Unnamed').join(', ') || 'None'}`);
        console.log(`📋 Initiatives Count: ${request.aopFormData.initiatives?.length || 0}`);
        console.log(`   Initiative Names: ${request.aopFormData.initiatives?.map((i)=>i.name || 'Unnamed').join(', ') || 'None'}`);
        console.log(`📝 AI Strategy Length: ${request.aopFormData.aiStrategyOverview?.length || 0} characters`);
        console.log('═══════════════════════════════════════════════════════════════');
    }
    // Use dynamic prompt system if enabled, otherwise use legacy hardcoded prompt
    const prompt = ("TURBOPACK compile-time truthy", 1) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$builder$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildDynamicPrompt"])(request) : "TURBOPACK unreachable";
    // Log prompt details
    if ("TURBOPACK compile-time truthy", 1) {
        console.log(`📏 Prompt Length: ${prompt.length} characters`);
        console.log(`🔧 Using ${("TURBOPACK compile-time truthy", 1) ? 'DYNAMIC' : "TURBOPACK unreachable"} prompt system`);
        console.log(`🚀 Sending to Claude API...`);
    }
    const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 8000,
        temperature: 0.7,
        messages: [
            {
                role: 'user',
                content: prompt
            }
        ]
    });
    // Log response details
    if ("TURBOPACK compile-time truthy", 1) {
        console.log(`✅ Received response from Claude`);
        const content = response.content[0];
        if (content.type === 'text') {
            console.log(`📏 Response Length: ${content.text.length} characters`);
        }
    }
    const content = response.content[0];
    if (content.type === 'text') {
        let result = parseAIResponse(content.text);
        // Log parsed result summary
        if ("TURBOPACK compile-time truthy", 1) {
            console.log('═══════════════════════════════════════════════════════════════');
            console.log('✨ PARSED AI RESPONSE');
            console.log('═══════════════════════════════════════════════════════════════');
            console.log(`💡 Insights: ${result.insights?.length || 0}`);
            console.log(`✅ Recommendations: ${result.recommendations?.length || 0}`);
            console.log(`⚠️  Risks: ${result.risks?.length || 0}`);
            console.log(`🎯 Opportunities: ${result.opportunities?.length || 0}`);
            console.log(`📊 KPI Suggestions: ${result.kpiSuggestions?.length || 0}`);
            console.log(`🤖 AI Readiness Score: ${result.aiReadinessScore}/100`);
            console.log(`📈 Confidence Score: ${result.confidenceScore}/100`);
            console.log('═══════════════════════════════════════════════════════════════');
        }
        // Validate response against submitted data
        result = validateAnalysisResponse(result, request);
        return result;
    }
    throw new Error('Unexpected response format');
}
function buildAnalysisPrompt(request) {
    // Extract FY27 specific data
    const aiStrategyOverview = request.aopFormData.aiStrategyOverview || 'Not provided';
    const businessMetrics = request.aopFormData.businessMetrics || [];
    const aiPerformanceMetrics = request.aopFormData.aiPerformanceMetrics || [];
    const initiatives = request.aopFormData.initiatives || [];
    const aiWorkforce = request.aopFormData.aiEnabledWorkforce || {};
    const appendixFAQs = request.aopFormData.appendixFAQs || [];
    // Introduction section data
    const teamDescription = request.aopFormData.teamDescription || 'Not provided';
    const responsibilities = request.aopFormData.responsibilities || 'Not provided';
    const departmentHead = request.aopFormData.departmentHead || 'Not provided';
    // AI Retrospective data
    const aiToolsPiloted = request.aopFormData.aiToolsPiloted || 'Not provided';
    const aiKeyWins = request.aopFormData.aiKeyWins || 'Not provided';
    const aiMissesChallenges = request.aopFormData.aiMissesChallenges || 'Not provided';
    const aiMeasurableImpacts = request.aopFormData.aiMeasurableImpacts || 'Not provided';
    // Prior year performance
    const performanceAnalysis = request.aopFormData.performanceAnalysis || 'Not provided';
    const priorYearOutcomes = request.aopFormData.priorYearOutcomes || 'Not provided';
    const basePrompt = `You are an expert FP&A (Financial Planning & Analysis) analyst with deep expertise in AI strategy and digital transformation, providing comprehensive budget analysis for the ${request.departmentName} department's FY${request.fiscalYear} AOP submission.

⚠️ CRITICAL INSTRUCTION: This analysis is for the ${request.departmentName} department. You MUST:
- Use ONLY the actual data, metrics, and initiatives from the ${request.departmentName} department provided below
- Tailor ALL analysis, insights, and recommendations specifically to the ${request.departmentName} function
- DO NOT use generic IT/Engineering examples (like GitHub Copilot, code quality, deployment velocity, etc.)
- DO NOT use examples from other departments unless explicitly comparing
- Reference the ACTUAL department name "${request.departmentName}" throughout your analysis
- Focus on KPIs and metrics relevant to ${request.departmentName}, not software development

═══════════════════════════════════════════════════════════════════════
ANALYSIS FRAMEWORK - THREE DIMENSIONS
═══════════════════════════════════════════════════════════════════════

You MUST analyze THREE dimensions and synthesize findings across all three:

═══════════════════════════════════════════════════════════════════════
📋 DEPARTMENT-SPECIFIC SUBMISSION DATA
═══════════════════════════════════════════════════════════════════════

SECTION 1: DEPARTMENT INFORMATION
──────────────────────────────────
Department Name: ${request.departmentName}
Fiscal Year: FY${request.fiscalYear}
Department Head: ${departmentHead}

Team Description:
${teamDescription}

Responsibilities:
${responsibilities}

AI Strategy Overview:
${aiStrategyOverview}

SECTION 2: BUSINESS & AI PERFORMANCE METRICS
──────────────────────────────────────────────

📊 Business Metrics Submitted: ${businessMetrics.length} metrics
${businessMetrics.length > 0 ? businessMetrics.map((m, idx)=>`
${idx + 1}. ${m.name || 'Unnamed'}
   - FY2025 Actual: ${m.fy2025Actual || 'N/A'}
   - FY2025 Plan: ${m.fy2025Plan || 'N/A'}
   - FY2026 YTD Actual: ${m.fy2026YtdActual || 'N/A'}
   - FY2027 Plan: ${m.fy2027Plan || 'N/A'}
   - YOY %: ${m.yoyPercent || 'N/A'}%`).join('\n') : '   No business metrics submitted'}

🤖 AI Performance Metrics Submitted: ${aiPerformanceMetrics.length} metrics
${aiPerformanceMetrics.length > 0 ? aiPerformanceMetrics.map((m, idx)=>`
${idx + 1}. ${m.name || 'Unnamed'}
   - FY2025 Actual: ${m.fy2025Actual || 'N/A'}
   - FY2026 YTD: ${m.fy2026Ytd || 'N/A'}
   - FY2027 Target: ${m.fy2027Target || 'N/A'}
   - Expected Impact: ${m.expectedImpact || 'N/A'}`).join('\n') : '   No AI metrics submitted'}

SECTION 3: PRIOR YEAR PERFORMANCE (FY26)
─────────────────────────────────────────

Performance Analysis:
${performanceAnalysis}

Prior Year Outcomes:
${priorYearOutcomes}

AI Tools Piloted in FY26:
${aiToolsPiloted}

AI Key Wins:
${aiKeyWins}

AI Measurable Impacts:
${aiMeasurableImpacts}

SECTION 4: KEY INITIATIVES FOR FY27
────────────────────────────────────

Total Initiatives Submitted: ${initiatives.length}
${initiatives.length > 0 ? initiatives.map((init, idx)=>`
${idx + 1}. ${init.name || 'Unnamed Initiative'}
   Description: ${init.description || 'N/A'}
   AI Integration Plan: ${init.aiIntegrationPlan || 'N/A'}
   Total Cost: $${init.totalCost || 'N/A'}
   AI Cost Impact: ${init.aiCostImpact || 'N/A'}
   Type: ${init.isBaseline ? 'Baseline' : 'Incremental'}`).join('\n') : '   No initiatives submitted'}

SECTION 5: AI-ENABLED WORKFORCE PLANNING
─────────────────────────────────────────

Tasks Augmented by AI:
${aiWorkforce.tasksAugmentedByAI || 'Not provided'}

Expected Productivity Improvement:
${aiWorkforce.expectedProductivityImprovement || 'Not provided'}

Skills Development Needed:
${aiWorkforce.skillsDevelopmentNeeded || 'Not provided'}

HC Justification (if applicable):
${aiWorkforce.hcIncreasesJustificationResources || 'Not provided'}

Workforce Planning Table: ${aiWorkforce.workforceTable?.length || 0} roles defined
AI Cost-Benefit Analysis: ${aiWorkforce.aiCostBenefitAnalysis?.length || 0} entries

SECTION 7: STRATEGIC FAQ RESPONSES
───────────────────────────────────

${appendixFAQs.slice(0, 5).map((faq, idx)=>`Q${idx + 1}: ${faq.question}
A${idx + 1}: ${faq.answer || 'Not answered'}`).join('\n\n')}

═══════════════════════════════════════════════════════════════════════
1. QUANTITATIVE FINANCIAL ANALYSIS
═══════════════════════════════════════════════════════════════════════

HISTORICAL FINANCIAL DATA (Uploaded):
${request.historicalData.length > 0 ? JSON.stringify(request.historicalData, null, 2) : 'No historical data uploaded'}

BUDGET/FORECAST DATA (Uploaded):
${request.budgetData.length > 0 ? JSON.stringify(request.budgetData, null, 2) : 'No budget data uploaded'}

FINANCIAL METRICS FROM SUBMISSION:
${JSON.stringify(businessMetrics, null, 2)}

REQUIRED QUANTITATIVE ANALYSIS:
- Perform variance analysis between historical actuals and planned budget
- Identify trends, anomalies, and patterns in spending/revenue
- Assess budget feasibility and realism based on historical performance
- Calculate year-over-year growth rates and evaluate reasonableness
- Analyze cost structure and efficiency ratios
- Flag any concerning variances or unrealistic projections

═══════════════════════════════════════════════════════════════════════
2. QUALITATIVE NARRATIVE ANALYSIS
═══════════════════════════════════════════════════════════════════════

AI STRATEGY OVERVIEW (Section 1):
${aiStrategyOverview}

AI RETROSPECTIVE - FY26 PERFORMANCE (Section 3):
- Tools Piloted/Adopted: ${aiToolsPiloted}
- Key Wins: ${aiKeyWins}
- Misses/Challenges: ${aiMissesChallenges}
- Measurable Impacts: ${aiMeasurableImpacts}

PRIOR YEAR PERFORMANCE ANALYSIS:
${performanceAnalysis}

PRIOR YEAR OUTCOMES:
${priorYearOutcomes}

KEY INITIATIVES (Section 4):
${JSON.stringify(initiatives.map((init)=>({
            name: init.name,
            description: init.description,
            aiIntegrationPlan: init.aiIntegrationPlan,
            aiToolsUsed: init.aiToolsUsed,
            totalCost: init.totalCost,
            aiCostImpact: init.aiCostImpact,
            isBaseline: init.isBaseline
        })), null, 2)}

AI-ENABLED WORKFORCE PLANNING (Section 5):
- Tasks Augmented by AI: ${aiWorkforce.tasksAugmentedByAI || 'Not provided'}
- Expected Productivity Improvement: ${aiWorkforce.expectedProductivityImprovement || 'Not provided'}
- Skills Development Needed: ${aiWorkforce.skillsDevelopmentNeeded || 'Not provided'}
- HC Justification: ${aiWorkforce.hcIncreasesJustificationResources || 'Not provided'}
- Workforce Table: ${JSON.stringify(aiWorkforce.workforceTable || [], null, 2)}
- AI Cost-Benefit Analysis: ${JSON.stringify(aiWorkforce.aiCostBenefitAnalysis || [], null, 2)}

STRATEGIC FAQ RESPONSES (Section 7 - Selected Key Questions):
${appendixFAQs.slice(0, 5).map((faq)=>`Q: ${faq.question}\nA: ${faq.answer || 'Not answered'}`).join('\n\n')}

REQUIRED QUALITATIVE ANALYSIS:
- Assess strategic alignment and logical consistency
- Evaluate depth of thinking in strategic responses
- Review AI strategy comprehensiveness and realism
- Analyze context and reasoning behind budget requests
- Evaluate quality of prior year learnings
- Assess leadership's understanding of AI opportunities

═══════════════════════════════════════════════════════════════════════
3. KPI EVALUATION & ENHANCEMENT
═══════════════════════════════════════════════════════════════════════

SELECTED BUSINESS KPIs FOR ${request.departmentName.toUpperCase()} DEPARTMENT:
${JSON.stringify(businessMetrics, null, 2)}

SELECTED AI PERFORMANCE METRICS FOR ${request.departmentName.toUpperCase()} DEPARTMENT:
${JSON.stringify(aiPerformanceMetrics, null, 2)}

REQUIRED KPI ANALYSIS (specific to ${request.departmentName} department):
- Evaluate if these are the OPTIMAL KPIs for the ${request.departmentName} function
- Determine if KPIs are leading indicators or lagging indicators for ${request.departmentName} performance
- Assess whether targets are realistic given the ${request.departmentName} department's AI augmentation plans
- Recommend ${request.departmentName}-specific KPIs for better performance tracking
- Suggest industry-standard benchmarks relevant to the ${request.departmentName} function
- Evaluate balance between ${request.departmentName} output metrics and efficiency metrics
- Check if AI metrics actually measure AI impact on ${request.departmentName} operations (not just usage)
- Consider what metrics are standard for ${request.departmentName} departments across industries

═══════════════════════════════════════════════════════════════════════
SPECIFIC FY27 FOCUS AREAS
═══════════════════════════════════════════════════════════════════════

1. AI STRATEGY EVALUATION FOR ${request.departmentName.toUpperCase()}:
   ✓ Is the ${request.departmentName} AI strategy comprehensive, specific, and realistic for this function?
   ✓ Are AI tool selections appropriate for ${request.departmentName} department's stated goals and function?
   ✓ Are productivity gain estimates realistic for ${request.departmentName} operations? (typical range: 15-30% for AI augmentation)
   ✓ Is AI adoption % target achievable given ${request.departmentName} department's current maturity?
   ✓ Does strategy show understanding of AI limitations specific to ${request.departmentName} work?
   ✓ Are the AI tools mentioned relevant to ${request.departmentName} workflows (not generic IT tools)?

2. AI-ENABLED WORKFORCE PLANNING ASSESSMENT:
   ✓ Review HC increase requests vs. AI augmentation claims (red flag if requesting HC while claiming high AI productivity gains)
   ✓ Flag HC increases that aren't justified given AI availability
   ✓ Validate HC reductions have clear AI compensation plans
   ✓ Assess if skills development plans align with AI tools mentioned
   ✓ Check if workforce planning table shows thoughtful role-by-role AI integration

3. AI COST-BENEFIT ANALYSIS VALIDATION:
   ✓ Evaluate ROI on AI tool investments - are benefits > costs?
   ✓ Check if payback periods are realistic (typically 6-18 months for AI tools)
   ✓ Compare AI costs vs. expected savings/benefits for reasonableness
   ✓ Flag if AI spending seems insufficient given ambitious stated strategy
   ✓ Assess if department is over-investing in AI without clear ROI

4. HISTORICAL PERFORMANCE CONTEXT:
   ✓ How did department perform vs. prior year targets? (use performanceAnalysis data)
   ✓ Were AI adoption barriers mentioned and addressed?
   ✓ Are FY27 targets realistic given FY26 actual performance?
   ✓ Do prior year learnings inform FY27 strategy?
   ✓ Is there evidence of learning from mistakes?

5. STRATEGIC THINKING EVALUATION (from FAQs):
   ✓ Quality of "biggest needle mover" response
   ✓ Innovation and risk-taking in "disruptive ideas"
   ✓ Competitive awareness from AI competitor analysis
   ✓ Resource allocation logic and trade-offs
   ✓ Depth of strategic thinking vs. surface-level responses

═══════════════════════════════════════════════════════════════════════
OUTPUT REQUIREMENTS
═══════════════════════════════════════════════════════════════════════

Provide comprehensive analysis with these EXACT sections:

1. **summary** (string): 2-3 paragraph executive summary for ${request.departmentName} department covering:
   - Overall budget feasibility assessment specific to ${request.departmentName} operations
   - Key concerns and strengths of the ${request.departmentName} department's submission
   - AI readiness and strategy evaluation for ${request.departmentName} function
   - Primary recommendation tailored to ${request.departmentName} department's needs
   - MUST mention the department name "${request.departmentName}" in the summary

2. **insights** (array, 5-7 insights): Critical findings across all three dimensions
   Format: [{"title": "Short insight title", "description": "Detailed explanation with specific data/numbers"}]
   Include mix of:
   - Financial variance findings
   - Strategic alignment observations  
   - AI strategy assessment
   - Performance trend analysis

3. **recommendations** (array, 5-7 specific recommendations): Actionable advice
   Format: [{"title": "Recommendation title", "description": "Detailed actionable steps"}]
   Include:
   - Budget optimization suggestions (with $ amounts where possible)
   - AI strategy improvements
   - Resource allocation adjustments
   - KPI enhancement recommendations
   - Risk mitigation actions

4. **risks** (array, 4-5 risks): Concerns and red flags
   Format: [{"title": "Risk title", "description": "Detailed risk explanation and potential impact"}]
   Categories:
   - Financial risks (budget unrealism, variance concerns, cost overruns)
   - AI adoption risks (over-optimistic automation estimates, insufficient training/change management)
   - Execution risks (resource constraints, dependencies, timeline concerns)
   - Strategic risks (KPI misalignment, competitive gaps, market changes)

5. **opportunities** (array, 3-4 opportunities): Areas for improvement
   Format: [{"title": "Opportunity title", "description": "How to capture this opportunity"}]
   Focus on:
   - Areas for greater AI leverage
   - Efficiency improvement potential
   - Innovation possibilities
   - Cost optimization opportunities

6. **kpiSuggestions** (array, 3-4 suggestions): ${request.departmentName}-specific KPI enhancements
   Format: [{"title": "KPI name", "description": "What to measure and how", "rationale": "Why this KPI is important for ${request.departmentName}"}]
   Suggest KPIs specifically relevant to ${request.departmentName} department:
   - Alternative or additional KPIs for better ${request.departmentName} performance tracking
   - Industry-standard metrics that ${request.departmentName} departments typically track
   - ${request.departmentName}-specific AI impact metrics that are missing or poorly defined
   - Leading indicators vs. current lagging indicators for ${request.departmentName} function
   - DO NOT suggest IT/Engineering metrics unless this is an IT department

7. **aiReadinessScore** (number, 0-100): Department's AI maturity score
   - 0-30: Early exploration (tools piloted, no real adoption)
   - 31-60: Growing adoption (some teams using AI, measurable but limited impact)
   - 61-80: Maturing practice (widespread adoption, clear productivity gains, systematic approach)
   - 81-100: AI-native operation (AI embedded in workflows, significant measurable impact, continuous innovation)
   
   Justify score based on:
   - Quality and specificity of AI strategy
   - Evidence of FY26 AI wins and measurable impacts
   - Comprehensiveness of FY27 AI plans
   - Realism of productivity estimates
   - Quality of AI cost-benefit analysis
   - Workforce planning sophistication

8. **confidenceScore** (number, 0-100): Your confidence in this analysis
   - Base on data quality, completeness of submission, and clarity of information
   - Lower confidence if critical data missing or inconsistent

═══════════════════════════════════════════════════════════════════════
ANALYSIS PRINCIPLES
═══════════════════════════════════════════════════════════════════════

✓ Be SPECIFIC - Reference actual numbers, percentages, and dollar amounts from the submission
✓ Be ACTIONABLE - Every recommendation should be implementable
✓ Be BALANCED - Acknowledge both strengths and concerns
✓ Be DATA-DRIVEN - Ground insights in quantitative and qualitative evidence
✓ Be REALISTIC - Consider typical AI productivity gains (15-30%), not science fiction
✓ CROSS-REFERENCE - Connect financial data, narrative explanations, and strategic claims
✓ FLAG INCONSISTENCIES - Note when claims don't match data or seem unrealistic

═══════════════════════════════════════════════════════════════════════
🔴 FINAL CRITICAL REMINDER 🔴
═══════════════════════════════════════════════════════════════════════

This is an analysis for ${request.departmentName} department. Your response MUST:
✅ Use only data from ${request.departmentName} department's actual submission
✅ Reference "${request.departmentName}" by name throughout the analysis
✅ Suggest KPIs appropriate for ${request.departmentName} function based on industry standards for this type of department
✅ Tailor AI strategy feedback to ${request.departmentName} workflows
❌ DO NOT use IT/Engineering examples (GitHub, code quality, deployment frequency) unless this IS an IT department
❌ DO NOT use generic software development metrics for non-technical departments
❌ DO NOT reference tools or metrics from other department types

═══════════════════════════════════════════════════════════════════════
⚠️⚠️⚠️ CRITICAL: USE ACTUAL DEPARTMENT DATA ONLY ⚠️⚠️⚠️
═══════════════════════════════════════════════════════════════════════

🎯 DEPARTMENT BEING ANALYZED: ${request.departmentName}

📊 ACTUAL BUSINESS METRICS SUBMITTED BY ${request.departmentName.toUpperCase()}:
${businessMetrics.length > 0 ? businessMetrics.map((m)=>`   • ${m.name || 'Unnamed metric'}`).join('\n') : '   • No business metrics submitted'}

🤖 ACTUAL AI PERFORMANCE METRICS SUBMITTED BY ${request.departmentName.toUpperCase()}:
${aiPerformanceMetrics.length > 0 ? aiPerformanceMetrics.map((m)=>`   • ${m.name || 'Unnamed metric'}`).join('\n') : '   • No AI metrics submitted'}

🎯 ACTUAL INITIATIVES SUBMITTED BY ${request.departmentName.toUpperCase()}:
${initiatives.length > 0 ? initiatives.map((i)=>`   • ${i.name || 'Unnamed initiative'}`).join('\n') : '   • No initiatives submitted'}

📋 DEPARTMENT-SPECIFIC FOCUS AREAS:

${request.departmentName === 'Finance' || request.departmentName === 'finance' ? `
FOR FINANCE DEPARTMENT - Focus on:
   • Financial operations metrics (DSO, DPO, cash conversion cycle)
   • Month-end close efficiency, reconciliation processes
   • Budget variance analysis, forecast accuracy
   • Compliance and audit readiness
   • AI tools for financial analysis, reporting automation, reconciliation
   • FP&A productivity improvements
` : request.departmentName === 'Marketing' || request.departmentName === 'marketing' ? `
FOR MARKETING DEPARTMENT - Focus on:
   • Customer acquisition cost (CAC), conversion rates
   • Campaign performance metrics, ROI, ROAS
   • Lead generation, pipeline contribution
   • Brand awareness, engagement metrics
   • AI tools for content creation, campaign optimization, audience targeting
   • Marketing automation efficiency
` : request.departmentName === 'Human Resources' || request.departmentName === 'HR' ? `
FOR HR DEPARTMENT - Focus on:
   • Time-to-hire, cost-per-hire
   • Employee turnover, retention rates
   • Onboarding completion, employee satisfaction
   • Recruiting efficiency, offer acceptance rate
   • AI tools for candidate screening, resume analysis, employee engagement
   • HR process automation
` : request.departmentName === 'Sales' || request.departmentName === 'sales' ? `
FOR SALES DEPARTMENT - Focus on:
   • Pipeline velocity, win rate, deal size
   • Sales cycle length, quota attainment
   • Lead conversion, opportunity progression
   • Customer retention, upsell/cross-sell rates
   • AI tools for lead scoring, sales forecasting, CRM optimization
   • Sales productivity per rep
` : request.departmentName === 'Operations' || request.departmentName === 'operations' ? `
FOR OPERATIONS DEPARTMENT - Focus on:
   • Process efficiency, cycle time reduction
   • Quality metrics, defect rates, SLA compliance
   • Resource utilization, capacity planning
   • Supply chain metrics, inventory turnover
   • AI tools for demand forecasting, process optimization, quality control
   • Operational cost reduction
` : request.departmentName === 'Information Technology' || request.departmentName === 'IT' || request.departmentName === 'Engineering' ? `
FOR IT/ENGINEERING DEPARTMENT - Focus on:
   • Development velocity, deployment frequency
   • System uptime, incident response time
   • Code quality, technical debt metrics
   • Feature delivery, sprint completion
   • AI tools for code generation, testing, infrastructure automation
   • Engineering productivity, DevOps efficiency
` : `
FOR ${request.departmentName.toUpperCase()} DEPARTMENT - Focus on:
   • Core operational metrics relevant to ${request.departmentName} function
   • Efficiency and productivity KPIs specific to ${request.departmentName}
   • AI tools appropriate for ${request.departmentName} workflows
   • Cost reduction and process improvement in ${request.departmentName} operations
   • Industry-standard metrics for ${request.departmentName} departments
`}

⚠️ MANDATORY REQUIREMENTS FOR THIS ANALYSIS:
1. Analyze ONLY the metrics, initiatives, and data listed above from ${request.departmentName}
2. Do NOT invent or assume metrics that weren't submitted
3. Do NOT use examples from other department types
4. If you suggest new KPIs, ensure they are relevant to ${request.departmentName} function
5. Reference the ACTUAL metric names and initiative names listed above
6. Tailor ALL recommendations specifically to ${request.departmentName} workflows

Format response as a JSON object with these exact keys: summary, insights, recommendations, risks, opportunities, kpiSuggestions, aiReadinessScore, confidenceScore

Each array element must follow the specified format. Be thorough but concise.`;
    const criticalInstructions = `

═══════════════════════════════════════════════════════════════════════
⚠️⚠️⚠️ CRITICAL ANALYSIS REQUIREMENTS ⚠️⚠️⚠️
═══════════════════════════════════════════════════════════════════════

1. 📋 USE ONLY SUBMITTED DATA:
   ✓ Analyze ONLY the data provided in the DEPARTMENT-SPECIFIC SUBMISSION DATA section above
   ✓ Reference specific metric names, initiative names, and numbers from the submission
   ✓ If a field shows "Not provided" or "N/A", acknowledge the gap rather than inventing data
   ✓ Do NOT fabricate metrics, costs, or details that weren't explicitly provided
   ✓ Every insight must trace back to actual submitted data

2. 🎯 DEPARTMENT-SPECIFIC ANALYSIS:
   This is ${request.departmentName} - Tailor ALL analysis to this department's function:
   
   ${request.departmentName === 'Finance' || request.departmentName === 'finance' ? `
   ➤ FINANCE FOCUS:
     • Financial operations: close processes, reconciliation, reporting cycles
     • Budgeting & forecasting accuracy and efficiency
     • Compliance, audit readiness, SOX controls
     • Cash management, working capital optimization
     • FP&A productivity and decision support
     • DO NOT use: software development, marketing, or sales metrics
   ` : request.departmentName === 'Marketing' || request.departmentName === 'marketing' ? `
   ➤ MARKETING FOCUS:
     • Customer acquisition: CAC, conversion rates, funnel metrics
     • Campaign performance: ROI, ROAS, engagement rates
     • Brand metrics: awareness, sentiment, reach
     • Lead generation and pipeline contribution
     • Content performance and marketing automation
     • DO NOT use: software development, finance, or sales metrics
   ` : request.departmentName === 'Sales' || request.departmentName === 'sales' ? `
   ➤ SALES FOCUS:
     • Pipeline management: velocity, coverage, progression
     • Quota attainment and win rates
     • Conversion rates across sales stages
     • Customer retention, upsell, cross-sell
     • Sales cycle efficiency and rep productivity
     • DO NOT use: software development, finance, or marketing metrics
   ` : request.departmentName === 'Human Resources' || request.departmentName === 'HR' ? `
   ➤ HR FOCUS:
     • Recruitment: time-to-hire, cost-per-hire, quality-of-hire
     • Retention: turnover rates, exit reasons, tenure analysis
     • Training & development: completion rates, skill gaps
     • Employee engagement and satisfaction
     • Compliance: labor law, benefits, payroll accuracy
     • DO NOT use: software development, finance, or sales metrics
   ` : request.departmentName === 'Information Technology' || request.departmentName === 'IT' || request.departmentName === 'Engineering' ? `
   ➤ IT/ENGINEERING FOCUS:
     • System reliability: uptime, incident response, MTTR
     • Development velocity: sprint completion, deployment frequency
     • Technical debt and code quality metrics
     • Infrastructure efficiency and cost optimization
     • DevOps maturity and automation coverage
     • DO NOT use: marketing, sales, or HR metrics
   ` : request.departmentName === 'Operations' || request.departmentName === 'operations' ? `
   ➤ OPERATIONS FOCUS:
     • Process efficiency: cycle time, throughput, utilization
     • Quality metrics: defect rates, SLA compliance
     • Supply chain: inventory turnover, lead times
     • Capacity planning and resource optimization
     • Operational cost per unit
     • DO NOT use: software development, marketing, or sales metrics
   ` : `
   ➤ ${request.departmentName.toUpperCase()} FOCUS:
     • Core operational metrics specific to ${request.departmentName} function
     • Efficiency and productivity KPIs relevant to ${request.departmentName}
     • Business outcomes unique to ${request.departmentName} department
     • Industry-standard metrics for ${request.departmentName} departments
     • DO NOT use generic examples from unrelated departments
   `}

3. 📊 CITE SPECIFIC DATA:
   ✓ Every insight MUST reference specific numbers, percentages, or dollar amounts from the submission
   ✓ Every recommendation MUST relate to specific metrics or initiatives mentioned above
   ✓ Every KPI suggestion MUST be relevant to ${request.departmentName}'s actual operations
   ✓ Use exact metric names as they appear in the submission (e.g., "${businessMetrics[0]?.name || 'the first metric'}")
   ✓ Reference specific initiative names when making recommendations

4. ⚠️ ACKNOWLEDGE DATA GAPS:
   ✓ If critical data is missing, explicitly note this in your analysis
   ✓ Recommend what additional data would improve the analysis
   ✓ Lower your confidenceScore if data quality is poor or incomplete
   ✓ Don't penalize departments for optional fields being blank
   ✓ Flag when missing data prevents thorough analysis

5. 🔒 JSON FORMAT ONLY:
   ✓ Your ENTIRE response MUST be valid JSON
   ✓ Use the EXACT structure specified in OUTPUT REQUIREMENTS
   ✓ Do NOT include any text outside the JSON structure
   ✓ No markdown, no code blocks, no explanations - JUST JSON
   ✓ Start with { and end with }
   ✓ Ensure all strings are properly escaped

═══════════════════════════════════════════════════════════════════════
🚨 FINAL VERIFICATION BEFORE RESPONDING 🚨
═══════════════════════════════════════════════════════════════════════

Before submitting your analysis, verify:
✅ Department name "${request.departmentName}" appears in your summary
✅ All insights reference ACTUAL submitted metrics by name
✅ All recommendations relate to ACTUAL submitted initiatives
✅ KPI suggestions are appropriate for ${request.departmentName} function
✅ No generic IT/software examples unless department is IT/Engineering
✅ Response is valid JSON with all required fields
✅ confidenceScore reflects actual data quality

Your analysis will be reviewed for adherence to these requirements.`;
    return basePrompt + criticalInstructions;
}
function parseAIResponse(text) {
    try {
        // Remove markdown code blocks if present
        const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(cleaned);
        // Validate required fields
        const requiredFields = [
            'summary',
            'insights',
            'recommendations',
            'risks',
            'opportunities',
            'kpiSuggestions',
            'aiReadinessScore',
            'confidenceScore'
        ];
        for (const field of requiredFields){
            if (!(field in parsed)) {
                console.warn(`Missing required field: ${field}`);
                // Provide defaults for missing fields
                if (field === 'kpiSuggestions') {
                    parsed[field] = [];
                } else if (field === 'aiReadinessScore' || field === 'confidenceScore') {
                    parsed[field] = 50;
                } else if (field === 'summary') {
                    parsed[field] = 'Analysis completed with limited data.';
                } else {
                    parsed[field] = [];
                }
            }
        }
        return parsed;
    } catch (error) {
        console.error('Error parsing AI response:', error);
        console.error('Raw text:', text);
        throw new Error('Failed to parse AI analysis. Please check the AI response format.');
    }
}
function validateAnalysisResponse(result, request) {
    // Development validation only
    if ("TURBOPACK compile-time truthy", 1) {
        console.log('🔎 Validating AI Response against submitted data...');
        // Extract submitted metric names
        const businessMetrics = request.aopFormData.businessMetrics || [];
        const aiPerformanceMetrics = request.aopFormData.aiPerformanceMetrics || [];
        const submittedMetricNames = [
            ...businessMetrics.map((m)=>(m.name || m.metricName || '').toLowerCase()).filter((n)=>n.length > 0),
            ...aiPerformanceMetrics.map((m)=>(m.name || m.metricName || '').toLowerCase()).filter((n)=>n.length > 0)
        ];
        // Extract submitted initiative names
        const initiatives = request.aopFormData.initiatives || [];
        const submittedInitiativeNames = initiatives.map((i)=>(i.name || '').toLowerCase()).filter((n)=>n.length > 0);
        // Combine all analysis text
        const allAnalysisText = [
            result.summary || '',
            ...(result.insights || []).map((i)=>`${i.title || ''} ${i.description || ''}`),
            ...(result.recommendations || []).map((r)=>`${r.title || ''} ${r.description || ''}`),
            ...(result.kpiSuggestions || []).map((k)=>`${k.title || ''} ${k.description || ''} ${k.rationale || ''}`)
        ].join(' ').toLowerCase();
        // Count referenced metrics
        const metricsReferenced = submittedMetricNames.filter((name)=>allAnalysisText.includes(name)).length;
        // Count referenced initiatives
        const initiativesReferenced = submittedInitiativeNames.filter((name)=>allAnalysisText.includes(name)).length;
        // Check if department name is referenced
        const departmentReferenced = allAnalysisText.includes(request.departmentName.toLowerCase());
        // Log validation results
        console.log('─────────────────────────────────────────────────────────────');
        console.log('📊 VALIDATION RESULTS:');
        console.log(`${departmentReferenced ? '✅' : '❌'} Department Referenced: ${departmentReferenced ? 'Yes' : 'No'} ("${request.departmentName}")`);
        console.log(`${metricsReferenced > 0 ? '✅' : '❌'} Metrics Referenced: ${metricsReferenced}/${submittedMetricNames.length}`);
        console.log(`${initiativesReferenced > 0 ? '✅' : '❌'} Initiatives Referenced: ${initiativesReferenced}/${submittedInitiativeNames.length}`);
        // Warnings for missing references
        if (metricsReferenced === 0 && submittedMetricNames.length > 0) {
            console.warn('⚠️  WARNING: Analysis does not reference any submitted metric names!');
            console.warn(`   Submitted metrics: ${submittedMetricNames.join(', ')}`);
        }
        if (initiativesReferenced === 0 && submittedInitiativeNames.length > 0) {
            console.warn('⚠️  WARNING: Analysis does not reference any submitted initiative names!');
            console.warn(`   Submitted initiatives: ${submittedInitiativeNames.join(', ')}`);
        }
        if (!departmentReferenced) {
            console.warn(`⚠️  WARNING: Analysis does not reference department name "${request.departmentName}"!`);
        }
        console.log('─────────────────────────────────────────────────────────────');
    }
    return result;
}
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/punycode [external] (punycode, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("punycode", () => require("punycode"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/lib/supabase.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/module/index.js [app-route] (ecmascript) <locals>");
;
const supabaseUrl = ("TURBOPACK compile-time value", "https://sdinhiycxvdpvifkxuhm.supabase.co");
const supabaseAnonKey = ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkaW5oaXljeHZkcHZpZmt4dWhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMjU5NzYsImV4cCI6MjA3NDkwMTk3Nn0.yFq34-qh8h6p_rZoqXJdqlqEseDopkwgffW8akQ-KQM");
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseAnonKey);
}),
"[project]/src/app/api/analyze/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ai$2d$analysis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ai-analysis.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase.ts [app-route] (ecmascript)");
;
;
;
async function POST(request) {
    try {
        const body = await request.json();
        // First, save the submission to the database
        const { data: submission, error: submissionError } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from('aop_submissions').insert({
            department_name: body.departmentName,
            fiscal_year: body.fiscalYear,
            department_head: body.aopFormData?.departmentHead || null,
            team_description: body.aopFormData?.teamDescription || null,
            responsibilities: body.aopFormData?.responsibilities || null,
            ai_strategy_overview: body.aopFormData?.aiStrategyOverview || null,
            form_data: body.aopFormData || {},
            status: 'draft',
            completion_percentage: 0
        }).select().single();
        if (submissionError) {
            console.error('Database error:', submissionError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Failed to save submission to database'
            }, {
                status: 500
            });
        }
        console.log('✅ Submission saved to database:', submission.id);
        // Then run the AI analysis
        const analysis = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ai$2d$analysis$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["analyzeSubmission"])({
            departmentName: body.departmentName,
            fiscalYear: body.fiscalYear,
            historicalData: body.historicalData || [],
            budgetData: body.budgetData || [],
            aopFormData: body.aopFormData,
            supportingDocs: body.supportingDocs
        });
        // Save the analysis results to the database
        const { error: analysisError } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from('ai_analysis_results').insert({
            submission_id: submission.id,
            summary: analysis.summary,
            ai_readiness_score: analysis.aiReadinessScore,
            confidence_score: analysis.confidenceScore,
            insights: analysis.insights,
            recommendations: analysis.recommendations,
            risks: analysis.risks,
            opportunities: analysis.opportunities,
            kpi_suggestions: analysis.kpiSuggestions
        });
        if (analysisError) {
            console.error('Analysis save error:', analysisError);
        // Don't fail the request, just log the error
        } else {
            console.log('✅ Analysis results saved to database');
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ...analysis,
            submissionId: submission.id
        });
    } catch (error) {
        console.error('Analysis error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to analyze submission'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__6845692a._.js.map