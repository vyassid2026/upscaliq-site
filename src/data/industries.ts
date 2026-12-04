import type { Faq, Point } from './services';

export interface Industry {
  slug: string;
  name: string;
  h1: string;
  seoTitle: string;
  description: string;
  cardText: string;
  intro: string;
  context: string;
  challenges: Point[];
  howWeHelp: Point[];
  vocabulary: string[];
  services: string[];
  caseStudies: string[];
  faqs: Faq[];
}

export const industries: Industry[] = [
  {
    slug: 'pharmaceutical',
    name: 'Pharmaceutical',
    h1: 'Pharmaceutical Sales, Distribution and Field-Force Technology Consulting',
    seoTitle: 'Pharma Field-Force & Sales Consulting | Upscaliq',
    description:
      'Pharma process and technology consulting: field-force reporting, chemist and stockist workflows, distribution visibility and sales analytics.',
    cardText: 'Field-force reporting, chemist and stockist workflows, distribution visibility and adoption.',
    intro:
      'Pharmaceutical sales runs on a network of medical representatives, area managers, stockists, chemists and doctors. When the systems connecting them are clunky, reporting becomes a compliance exercise rather than a source of insight.',
    context:
      'We bring hands-on experience of pharma sales and distribution workflows to the process and technology decisions you face — whether you are selecting a field-force platform, improving one that is under-used, or connecting secondary sales data to management reporting. We do not disclose any client’s confidential information; we bring the domain understanding.',
    challenges: [
      { title: 'Field-force reporting that MRs avoid', text: 'Daily call reports and visit logging feel like admin, so data is late, incomplete or entered in bulk at month-end.' },
      { title: 'Limited secondary sales visibility', text: 'Primary sales are known, but what actually moves from stockist to chemist — and why — is unclear.' },
      { title: 'Chemist and stockist order friction', text: 'Orders, schemes, returns and expiry claims travel through calls, messages and spreadsheets.' },
      { title: 'Reports that do not drive action', text: 'Managers receive many reports but few that show coverage gaps, territory performance or which actions to take.' },
    ],
    howWeHelp: [
      { title: 'Workflow and requirements design', text: 'Map MR, manager, stockist and chemist workflows and document requirements for a new or existing platform.' },
      { title: 'Implementation and adoption', text: 'Configuration support, UAT, role-based training and adoption reviews so the field team actually uses the system.' },
      { title: 'Sales and distribution dashboards', text: 'KPI definitions and dashboards for coverage, call quality, secondary sales and territory performance.' },
      { title: 'Practical automation', text: 'Automate routine reporting and order-handling steps, with review where accuracy matters.' },
    ],
    vocabulary: ['Medical representatives (MRs)', 'Daily call reports (DCR)', 'Doctor coverage and call frequency', 'Primary and secondary sales', 'Stockists, CFAs and chemists', 'Schemes, returns and expiry'],
    services: ['business-process-transformation', 'business-analysis-documentation', 'implementation-consulting', 'saas-custom-product-development'],
    caseStudies: ['pharma-sales-distribution-workflows', 'lead-management-distribution-platform'],
    faqs: [
      { q: 'Do you sell a pharma software product?', a: 'No. We are independent. We help you define requirements, choose, implement and improve the platform that fits your business.' },
      { q: 'Can you help improve adoption of a system we already have?', a: 'Yes. Low adoption is usually a mix of workflow fit, training and incentives. We review all three and recommend practical changes.' },
      { q: 'Do you work with small and mid-sized pharma companies?', a: 'Yes. Smaller field teams often gain the most from simpler, well-adopted processes and focused reporting.' },
    ],
  },
  {
    slug: 'saas-technology',
    name: 'SaaS & Technology',
    h1: 'SaaS Product, Implementation and Sales Enablement Consulting',
    seoTitle: 'SaaS Product, Implementation & Presales Consulting | Upscaliq',
    description:
      'Consulting for SaaS companies: product enhancement, integrations, customer implementation, onboarding, product demos, presales and AI adoption.',
    cardText: 'Product enhancement, integrations, implementation, demos, presales and customer adoption.',
    intro:
      'SaaS companies live or die on three things: building what customers will pay for, getting customers live quickly, and explaining value clearly enough to win the next deal.',
    context:
      'The founder’s background is in enterprise SaaS — implementation, business analysis, product delivery and presales — so we understand the connections between those functions and where they break down. We work across product, delivery and sales rather than inside one silo.',
    challenges: [
      { title: 'Roadmap pulled in every direction', text: 'Large customers, sales promises and technical debt compete for the same capacity.' },
      { title: 'Slow, inconsistent implementations', text: 'Every customer onboarding is reinvented, time-to-value stretches and churn risk grows.' },
      { title: 'Demos that show features, not value', text: 'Product demos tour the interface instead of solving the prospect’s problem.' },
      { title: 'Integration requests pile up', text: 'Customers expect the product to connect with their CRM, ERP and other tools.' },
    ],
    howWeHelp: [
      { title: 'Product discovery and enhancement', text: 'Prioritise the roadmap around adoption and revenue; modernise key workflows and add practical AI features.' },
      { title: 'Implementation methodology', text: 'Repeatable onboarding plans, templates, UAT and handover from sales to delivery.' },
      { title: 'Presales and sales enablement', text: 'Demo storylines, pitch decks, RFP answer libraries and competitor talking points.' },
      { title: 'AI adoption across the team', text: 'Role-specific AI workflows for product, QA, design, marketing, presales and sales teams.' },
    ],
    vocabulary: ['Product-market fit', 'Customer onboarding and time-to-value', 'Implementation playbooks', 'Product demos and POCs', 'RFP / RFI responses', 'Integrations and APIs'],
    services: ['mvp-product-development', 'sales-enablement-presales', 'implementation-consulting', 'ai-integration-product-enhancement'],
    caseStudies: ['saas-10-day-transformation', 'ai-sales-product-enhancement', 'enterprise-elearning-platform'],
    faqs: [
      { q: 'Can you act as an interim product or presales lead?', a: 'Yes, on a defined part-time basis while you hire or while a specific initiative is under way.' },
      { q: 'Do you work with early-stage SaaS companies?', a: 'Yes. Early-stage companies often need help defining the MVP, the first sales story and a repeatable onboarding process.' },
      { q: 'Can you help add AI features to our product?', a: 'Yes. We start from the user workflow, design where AI assists and where people approve, and coordinate the build.' },
    ],
  },
  {
    slug: 'startups-smes',
    name: 'Startups & Growing SMEs',
    h1: 'Growth, Process and Technology Consulting for Startups and SMEs',
    seoTitle: 'Startup & SME Growth Consulting | Upscaliq',
    description:
      'Practical growth, MVP, process, CRM, digital presence and automation support for startups and growing small and medium-sized businesses.',
    cardText: 'MVP decisions, process foundations, CRM, digital presence, lead generation and automation.',
    intro:
      'Startups and growing SMEs face a particular problem: everything matters, budgets are limited and the founder is usually doing three jobs at once.',
    context:
      'We help you decide what to do first and put foundations in place that will not need to be rebuilt in a year — a focused product, a sales process and CRM, a credible website and a few automations that give you hours back each week.',
    challenges: [
      { title: 'Too many priorities', text: 'Product, sales, marketing, hiring and operations all compete for the founder’s attention.' },
      { title: 'Processes that do not scale', text: 'What worked with five people breaks at twenty — approvals, handovers and reporting become bottlenecks.' },
      { title: 'Invisible online', text: 'The website does not explain the offer, rank in search or generate enquiries.' },
      { title: 'Technology chosen in a hurry', text: 'Tools adopted ad hoc create duplicate data and manual workarounds.' },
    ],
    howWeHelp: [
      { title: 'A practical growth and technology roadmap', text: 'A sequenced plan that fits your stage, team and budget.' },
      { title: 'MVP and product decisions', text: 'Scope the smallest product that proves value and plan how it will grow.' },
      { title: 'Sales process, CRM and digital presence', text: 'A CRM your team uses, a website that converts and a clear go-to-market plan.' },
      { title: 'Automation that saves founder time', text: 'Automate repetitive admin, reporting and follow-ups, with sensible review steps.' },
    ],
    vocabulary: ['MVP and product roadmap', 'Founder-led sales', 'CRM setup and pipeline', 'Lead generation', 'Process foundations and SOPs', 'Workflow automation'],
    services: ['marketing-growth-consulting', 'mvp-product-development', 'website-development', 'ai-workflow-automation'],
    caseStudies: ['saas-10-day-transformation', 'lead-management-distribution-platform'],
    faqs: [
      { q: 'We have a limited budget. Where should we start?', a: 'Usually with a short discovery engagement. It produces a prioritised plan so you spend on what matters most first.' },
      { q: 'Can you work with us part-time over several months?', a: 'Yes. Many smaller businesses prefer a monthly advisory arrangement with defined deliverables.' },
      { q: 'Do you only work with tech startups?', a: 'No. We work with service, trading and manufacturing SMEs as well as technology companies.' },
    ],
  },
  {
    slug: 'manufacturing-industrial',
    name: 'Manufacturing & Industrial',
    h1: 'Manufacturing and Industrial Process, Integration and Dashboard Consulting',
    seoTitle: 'Manufacturing Process & Dashboard Consulting | Upscaliq',
    description:
      'Process and technology consulting for manufacturers: operational workflows, asset visibility, B2B processes, system integration and dashboards.',
    cardText: 'Operational workflows, asset visibility, B2B processes, system integration and dashboards.',
    intro:
      'Manufacturing and industrial businesses often run on a mix of an ERP, spreadsheets, paper records and experienced people who know where everything is. That works — until it does not.',
    context:
      'We help connect processes, data and systems to improve operational control: tracking assets, digitising buyer and supplier workflows, integrating systems and giving management dashboards they can rely on. We are a focused partner here and will be clear about scope and where specialist support is needed.',
    challenges: [
      { title: 'Limited asset and inventory visibility', text: 'Equipment, tools and materials are hard to locate, audit or maintain on schedule.' },
      { title: 'Paper and spreadsheet workflows', text: 'Inspections, approvals and shop-floor reports are captured manually and re-keyed later.' },
      { title: 'Disconnected systems', text: 'ERP, accounting, CRM and operational tools do not share data, so reporting is slow.' },
      { title: 'Complex B2B buying and selling', text: 'Enquiries, quotations, orders and supplier communication are spread across email and phone.' },
    ],
    howWeHelp: [
      { title: 'Operational process mapping', text: 'Document current workflows and design digital processes for approvals, inspections and reporting.' },
      { title: 'Asset tracking and visibility', text: 'Requirements and implementation support for asset management, including RFID-enabled tracking.' },
      { title: 'System integration', text: 'Define data flows and APIs between ERP, CRM and operational systems.' },
      { title: 'Management dashboards', text: 'KPI definitions and dashboards for production, assets, sales and departmental performance.' },
    ],
    vocabulary: ['Asset lifecycle and audits', 'RFID tagging and tracking', 'Buyer / supplier workflows and RFQs', 'ERP integration', 'Shop-floor reporting', 'Departmental KPIs'],
    services: ['business-process-transformation', 'business-analysis-documentation', 'saas-custom-product-development', 'implementation-consulting'],
    caseStudies: ['asset-management-rfid-platform'],
    faqs: [
      { q: 'Do you install RFID hardware?', a: 'No. We help define requirements, processes and software workflows and coordinate with hardware and integration specialists.' },
      { q: 'Can you work with our existing ERP?', a: 'Yes. We usually start by understanding what your ERP already does well and integrate around it rather than replacing it.' },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
