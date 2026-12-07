export interface CaseStudy {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  /** 'engagement' = Upscaliq client engagement. 'experience' = founder's professional experience before/outside Upscaliq. */
  type: 'engagement' | 'experience';
  businessType: string;
  /** Client name. Leave out until the client has agreed in writing to be named. */
  client?: string;
  capability: string;
  challenge: string;
  whyItMattered: string;
  role: string;
  approach: string[];
  deliverables: string[];
  outcome: string;
  metrics?: { value: string; label: string }[];
  services: string[];
  industries: string[];
}

export const typeLabel = {
  engagement: 'Upscaliq engagement',
  experience: 'Founder experience',
} as const;

export const caseStudies: CaseStudy[] = [
  {
    slug: 'saas-10-day-transformation',
    title: 'A SaaS company, ten days, five departments',
    seoTitle: 'Case Study: 10-Day AI Transformation for SaaS | Upscaliq',
    description:
      'How Upscaliq helped a 20-person SaaS company adopt AI across five departments, cut AI tools from 12+ to 6 and build a sales toolkit in ten days.',
    type: 'engagement',
    businessType: 'SaaS product company, approximately 20 people',
    capability: 'AI adoption, sales enablement and process improvement',
    challenge:
      'The company had too many AI tools and no shared way of using them, no consistent brand or sales material, and a CEO pulled into daily operations instead of strategy.',
    whyItMattered:
      'Every department was working harder than it needed to, the sales team lacked material to compete confidently, and overlapping AI subscriptions were costing money without a clear return.',
    role:
      'Upscaliq led the engagement end to end: assessment, AI training for each department, process recommendations and the sales and marketing deliverables.',
    approach: [
      'Department-by-department review of workflows and AI tool usage across development, QA, design, marketing, presales and sales.',
      'Live, hands-on AI training built around each team’s actual daily tasks rather than generic demos.',
      'Rationalisation of AI subscriptions — from more than twelve tools to six.',
      'Process gap review with leadership so the CEO could step back from daily operations.',
      'Production of the brand, product and sales material the team needed to compete.',
    ],
    deliverables: [
      'Brand guidelines, website SEO redesign recommendations and UI/UX enhancements',
      'Product portfolio, pricing strategy input and competitor analysis',
      'Sales pitch deck, product demo script, calling script, flyers and brochures',
      'Six blog articles',
      'Role-specific AI workflows and training for five departments',
    ],
    outcome:
      'The client team reported significant time savings across several functions and a meaningful reduction in AI subscription spend. The figures below were reported by the client’s teams at the end of the engagement.',
    metrics: [
      { value: '70%', label: 'time saved — design team' },
      { value: '50%', label: 'time saved — QA team' },
      { value: '30%', label: 'time saved — presales team' },
      { value: '12+ → 6', label: 'AI tools after rationalisation' },
    ],
    services: ['ai-integration-product-enhancement', 'sales-enablement-presales', 'marketing-growth-consulting'],
    industries: ['saas-technology', 'startups-smes'],
  },
  {
    slug: 'lead-management-distribution-platform',
    title: 'Lead allocation and distribution rules for a sales platform',
    seoTitle: 'Case Study: Lead Management Platform | Upscaliq',
    description:
      'Business rules, role and geography logic, dashboards and notifications for a lead management and distribution platform.',
    type: 'experience',
    businessType: 'B2B sales organisation with a distributed field team',
    capability: 'Business analysis and sales process design',
    challenge:
      'Leads were arriving from several sources and being assigned manually. Transfers between territories and roles were inconsistent, and managers could not see which leads were stuck.',
    whyItMattered:
      'Slow or unclear lead ownership meant prospects waited too long for contact, and leadership could not judge pipeline health or team performance reliably.',
    role:
      'Business analysis and product delivery: requirements gathering, business-rule design and coordination with the development team.',
    approach: [
      'Mapped how leads arrived, who should own them and when they should move.',
      'Designed allocation rules based on role, geography and workload.',
      'Defined transfer and escalation logic with audit history.',
      'Specified notifications and dashboards for sales staff and managers.',
    ],
    deliverables: [
      'Lead lifecycle and allocation rule documentation',
      'Role and geography hierarchy model',
      'Dashboard and notification requirements',
      'User stories with acceptance criteria and UAT scenarios',
    ],
    outcome:
      'The platform moved lead assignment from manual judgement to documented, auditable rules, giving managers clearer visibility of ownership and pipeline status.',
    services: ['business-analysis-documentation', 'marketing-growth-consulting'],
    industries: ['startups-smes', 'pharmaceutical'],
  },
  {
    slug: 'pharma-sales-distribution-workflows',
    title: 'Field-force and distribution workflows in pharmaceutical sales',
    seoTitle: 'Case Study: Pharma Field-Force Workflows | Upscaliq',
    description:
      'Requirements and implementation experience across pharma field-force reporting, chemist orders, stockist controls and sales visibility.',
    type: 'experience',
    businessType: 'Pharmaceutical sales and distribution',
    capability: 'Domain workflow design and implementation',
    challenge:
      'Field reporting, chemist orders and stockist processes were spread across disconnected tools, making secondary sales and team activity hard to see.',
    whyItMattered:
      'Without timely, trustworthy field and distribution data, sales managers could not plan coverage, manage territories or respond to stock issues quickly.',
    role:
      'Business analysis, implementation and adoption support across field-force and distribution workflows.',
    approach: [
      'Mapped MR, manager, chemist and stockist workflows end to end.',
      'Defined requirements for daily reporting, order capture and stockist controls.',
      'Supported configuration, user acceptance testing and rollout.',
      'Designed reports for coverage, activity and sales visibility.',
    ],
    deliverables: [
      'Process maps for field and distribution workflows',
      'Functional requirements and role definitions',
      'UAT scenarios and rollout support material',
      'Sales and activity reporting requirements',
    ],
    outcome:
      'The work gave field and management teams a more structured, consistent way to capture activity and orders, and a clearer view of sales across the distribution chain.',
    services: ['business-process-transformation', 'implementation-consulting', 'business-analysis-documentation'],
    industries: ['pharmaceutical'],
  },
  {
    slug: 'ai-sales-product-enhancement',
    title: 'AI-enabled enhancement of a B2B sales product',
    seoTitle: 'Case Study: AI-Enabled Sales Product | Upscaliq',
    description:
      'Designing AI-assisted ideal customer profiling, prospect research and outreach drafting — with human review — inside a B2B sales product.',
    type: 'experience',
    businessType: 'B2B sales software product',
    capability: 'Product enhancement and AI workflow design',
    challenge:
      'Users spent considerable time researching prospects and writing outreach, and the product needed to help them focus on the right accounts.',
    whyItMattered:
      'Sales teams judge tools by whether they save time and improve targeting. AI assistance could deliver both — but only if output quality stayed under human control.',
    role: 'Product and AI workflow design: requirements, user flows and human-review design for the new capabilities.',
    approach: [
      'Defined how ideal customer profiles would be captured and applied.',
      'Designed AI-assisted customer profiling and prospect research flows.',
      'Specified AI-drafted outreach with mandatory human review and editing before sending.',
      'Prioritised enhancements by user value and implementation effort.',
    ],
    deliverables: [
      'Product requirements for ICP and profiling features',
      'AI-assisted drafting workflow with review checkpoints',
      'User stories and acceptance criteria',
      'Release prioritisation',
    ],
    outcome:
      'The product gained AI-assisted capabilities designed around real sales workflows, with human review built in rather than added afterwards.',
    services: ['ai-integration-product-enhancement', 'mvp-product-development', 'ai-workflow-automation'],
    industries: ['saas-technology'],
  },
  {
    slug: 'asset-management-rfid-platform',
    title: 'RFID-enabled asset management workflows',
    seoTitle: 'Case Study: RFID Asset Management | Upscaliq',
    description:
      'Workflow and requirements work for an asset management platform using RFID to improve asset visibility, tracking and audit control.',
    type: 'experience',
    businessType: 'Asset management platform for industrial and enterprise users',
    capability: 'Product requirements and workflow enhancement',
    challenge:
      'Organisations struggled to know where assets were, who held them and whether audits matched reality — largely because tracking depended on manual records.',
    whyItMattered:
      'Lost or untracked assets mean unnecessary purchases, missed maintenance and audit risk.',
    role: 'Business analysis and product delivery for RFID-enabled workflow enhancements.',
    approach: [
      'Mapped asset lifecycle workflows: tagging, issue, transfer, audit and disposal.',
      'Defined RFID-enabled scanning and audit flows alongside manual fallbacks.',
      'Specified exception handling for missing or mismatched assets.',
      'Designed management reporting for asset status and audit results.',
    ],
    deliverables: [
      'Asset lifecycle process maps',
      'Functional requirements for RFID-enabled workflows',
      'Audit and exception-handling rules',
      'Reporting requirements',
    ],
    outcome:
      'The enhancements gave users a structured, RFID-supported way to track and audit assets, reducing reliance on manual reconciliation.',
    services: ['saas-custom-product-development', 'business-analysis-documentation', 'implementation-consulting'],
    industries: ['manufacturing-industrial'],
  },
  {
    slug: 'enterprise-elearning-platform',
    title: 'Learning, assessment and certification workflows for an enterprise e-learning platform',
    seoTitle: 'Case Study: Enterprise E-Learning Platform | Upscaliq',
    description:
      'Requirements, workflows and reporting for an enterprise e-learning platform covering content, assessments, certificates and learner progress.',
    type: 'experience',
    businessType: 'Enterprise e-learning platform',
    capability: 'Requirements, workflow design and implementation',
    challenge:
      'Enterprise customers needed to assign learning, assess understanding, issue certificates and report progress across large, structured workforces.',
    whyItMattered:
      'Training that cannot be tracked cannot be proven — and for many enterprises, proof of training is a compliance requirement.',
    role: 'Business analysis, implementation and learning-operations workflow design.',
    approach: [
      'Defined content structures, learning paths and assignment rules.',
      'Specified assessment, scoring and certification logic.',
      'Designed progress and completion reporting for administrators and managers.',
      'Supported customer implementation and user acceptance testing.',
    ],
    deliverables: [
      'Functional requirements for content, assessment and certification',
      'Role and permission matrix',
      'Reporting requirements',
      'Implementation and UAT material',
    ],
    outcome:
      'The platform supported structured enterprise learning operations with clear tracking of assignments, assessments and certification.',
    services: ['implementation-consulting', 'mvp-product-development', 'business-analysis-documentation'],
    industries: ['saas-technology'],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
