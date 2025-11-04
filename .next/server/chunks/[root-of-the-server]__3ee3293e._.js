module.exports = [
"[project]/.next-internal/server/app/api/framework-chat/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
        if ("TURBOPACK compile-time truthy", 1) {
            // Server environment: skip persistence
            return;
        }
        //TURBOPACK unreachable
        ;
    } catch (error) {
        console.error('Error saving framework:', error);
        throw error;
    }
}
function resetFramework() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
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
"[project]/src/app/api/framework-chat/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__Anthropic__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/client.mjs [app-route] (ecmascript) <export Anthropic as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prompt-framework.ts [app-route] (ecmascript)");
;
;
;
const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__Anthropic__as__default$3e$__["default"]({
    apiKey: process.env.ANTHROPIC_API_KEY
});
async function POST(request) {
    try {
        const { userMessage } = await request.json();
        if (!userMessage || typeof userMessage !== 'string') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Invalid request: userMessage is required'
            }, {
                status: 400
            });
        }
        // Load current framework
        const currentFramework = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadFramework"])();
        const frameworkSummary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFrameworkSummary"])(currentFramework);
        // Build prompt for Claude to help modify the framework
        const systemPrompt = `You are an AI assistant helping users configure their AI budget analyst framework.

Current Framework Configuration:
${frameworkSummary}

The user wants to modify this framework. Your job is to:
1. Understand what changes they want to make
2. Explain the implications of those changes
3. Provide the updated framework configuration as JSON

The framework has these customizable parts:
- **dimensions**: Three analysis dimensions (quantitative, qualitative, kpiEvaluation) with weights
- **focusAreas**: Specific areas to evaluate (can be enabled/disabled)
- **principles**: Core analysis principles
- **outputStructure**: What fields the analysis should return
- **departmentGuidelines**: Department-specific focus areas

Respond with:
1. A conversational explanation of what you're changing and why
2. The complete updated framework as JSON in a code block

Format your response as:
[Your explanation here]

\`\`\`json
{
  "dimensions": {...},
  "focusAreas": [...],
  "principles": [...],
  "outputStructure": [...],
  "departmentGuidelines": {...}
}
\`\`\`

Be conversational and helpful. Ask clarifying questions if the user's request is ambiguous.`;
        const response = await client.messages.create({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 4000,
            temperature: 0.7,
            messages: [
                {
                    role: 'user',
                    content: userMessage
                }
            ],
            system: systemPrompt
        });
        const content = response.content[0];
        if (content.type !== 'text') {
            throw new Error('Unexpected response type');
        }
        const assistantMessage = content.text;
        // Try to extract JSON from the response
        const jsonMatch = assistantMessage.match(/```json\n([\s\S]*?)\n```/);
        let updatedFramework = null;
        if (jsonMatch && jsonMatch[1]) {
            try {
                updatedFramework = JSON.parse(jsonMatch[1]);
            } catch (e) {
                console.error('Failed to parse framework JSON:', e);
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: assistantMessage,
            updatedFramework,
            currentFramework
        });
    } catch (error) {
        console.error('Framework chat error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to process framework modification',
            details: error.message
        }, {
            status: 500
        });
    }
}
async function GET() {
    try {
        const framework = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadFramework"])();
        const summary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFrameworkSummary"])(framework);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            framework,
            summary
        });
    } catch (error) {
        console.error('Error loading framework:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to load framework',
            details: error.message
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        const { framework } = await request.json();
        if (!framework) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Framework data is required'
            }, {
                status: 400
            });
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prompt$2d$framework$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveFramework"])(framework);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Framework updated successfully',
            framework
        });
    } catch (error) {
        console.error('Error saving framework:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to save framework',
            details: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3ee3293e._.js.map