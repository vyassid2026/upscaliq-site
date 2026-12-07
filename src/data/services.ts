export interface Faq { q: string; a: string }
export interface Point { title: string; text: string }
export type DivisionSlug = 'consulting' | 'product';

export interface ServicePage {
  slug: string;
  kind: 'category' | 'service'; // 11 service categories; 'service' = deeper sub-page of a category
  division: DivisionSlug;
  parent?: string; // parent category slug for sub-pages
  number?: string; // category number within its division
  navTitle: string;
  h1: string;
  seoTitle: string;
  description: string;
  summary: string; // short outcome-led summary used on cards
  tags?: string[]; // 3–4 capability tags for category cards
  objective?: string; // business objective
  forWho: string;
  problem: string;
  impact: string[];
  approachIntro: string;
  approach: Point[];
  deliverables: string[];
  /** What the client provides, and what is outside scope. Timelines are agreed after scoping. */
  scope?: { client: string[]; excluded: string[] };
  /** A specific fixed-scope offer shown on the page (e.g. the 10-day AI programme). */
  offer?: { id: string; title: string; intro: string; points: string[]; caseStudy?: string };
  process: [string, string, string, string, string]; // Discover, Define, Design, Implement, Improve
  deliveryNote?: string;
  caseStudies: string[];
  related: string[];
  industries: string[];
  faqs: Faq[];
}

export const divisions = [
  {
    slug: 'consulting' as const,
    name: 'Consulting Services',
    short: 'Consulting',
    intro: 'We understand the business: processes, requirements, implementation, sales and growth — analysed, designed and put into practice with your team.',
  },
  {
    slug: 'product' as const,
    name: 'Product Development & AI',
    short: 'Product & AI',
    intro: 'We deliver the technology: SaaS and custom products, MVPs, AI inside your product and workflows, and websites — built around the business case.',
  },
];

export const services: ServicePage[] = [
  {
    slug: 'business-process-transformation',
    kind: 'category',
    division: 'consulting',
    number: '01',
    navTitle: 'Business Process & Operational Consulting',
    h1: 'Business Process & Operational Consulting',
    seoTitle: 'Business Process & Operational Consulting | Upscaliq',
    description:
      'Business process assessment, business analysis, BRD/FRD documentation, implementation planning, UAT, SOPs and adoption support for growing businesses.',
    summary:
      'Understand how work really gets done, remove the friction and design processes — and systems — that can scale with you.',
    tags: ['Process assessment', 'Business analysis & BRD/FRD', 'Implementation & UAT', 'SOPs & adoption'],
    objective: 'Reduce avoidable effort, improve process consistency and support scalable operations.',
    forWho:
      'Growing businesses where work depends on spreadsheets, WhatsApp messages and a few key people; and companies about to buy or build software who need requirements that will actually hold up.',
    problem:
      'Software rarely fails because of code alone. It fails because the process it was meant to support was never clearly understood, requirements were vague, or nobody planned how people would adopt it. We bring structured business analysis and implementation discipline to that gap.',
    impact: [
      'Manual re-entry and approvals by message create delays and errors that nobody measures.',
      'Vendors build what was written, not what was needed, when requirements are unclear.',
      'New systems go live and are quietly abandoned because training and SOPs were skipped.',
      'Managers lack visibility because the process does not capture the data they need.',
    ],
    approachIntro:
      'We map the current state honestly, agree a target state with the people who do the work, and document it well enough to build, buy or implement against.',
    approach: [
      { title: 'Process assessment and improvement', text: 'Current-state mapping, friction analysis and a target-state design prioritised by effort and value.' },
      { title: 'Business analysis and documentation', text: 'BRD, FRD, FRS and SRS documents, use cases, user stories and acceptance criteria your vendors and developers can work from.' },
      { title: 'Implementation planning and coordination', text: 'Rollout plans, data migration considerations, vendor coordination and go-live readiness.' },
      { title: 'UAT, SOPs and adoption', text: 'Test scenarios, user acceptance testing, standard operating procedures, training and governance after go-live.' },
    ],
    deliverables: [
      'Current-state and target-state process maps',
      'Prioritised improvement roadmap',
      'BRD / FRD / SRS and user stories with acceptance criteria',
      'Implementation and rollout plan',
      'UAT scenarios and sign-off checklist',
      'SOPs and training material',
    ],
    process: [
      'Shadow and interview the teams involved, and collect the documents, sheets and systems they use today.',
      'Agree the problems worth solving and the measures of success.',
      'Design the target process and document requirements in the format your delivery team needs.',
      'Coordinate build or configuration, run UAT and support go-live.',
      'Review adoption and process data after launch and adjust SOPs and training.',
    ],
    scope: {
      client: [
        'A sponsor who can make process decisions',
        'Time with the people who run each process today',
        'Access to current documents, reports and system screens',
      ],
      excluded: [
        'Software licences or development work (available separately)',
        'Running the process on your behalf after handover',
      ],
    },
    caseStudies: ['lead-management-distribution-platform', 'pharma-sales-distribution-workflows', 'asset-management-rfid-platform'],
    related: ['business-analysis-documentation', 'implementation-consulting', 'ai-intelligent-automation'],
    industries: ['pharmaceutical', 'manufacturing-industrial', 'startups-smes'],
    faqs: [
      { q: 'Do we need to buy new software?', a: 'Not always. Some of the most valuable improvements are process and responsibility changes. Where software is needed, the requirements we produce help you choose and implement it well.' },
      { q: 'Can you work with our existing software vendor?', a: 'Yes. We often act as the business-side analyst between your team and the vendor, translating needs into clear requirements and testing what is delivered.' },
      { q: 'How long does a process assessment take?', a: 'It depends on the number of teams and processes in scope. A focused assessment of one core process is typically a matter of weeks, not months.' },
    ],
  },
  {
    slug: 'business-analysis-documentation',
    kind: 'category',
    division: 'consulting',
    number: '02',
    navTitle: 'Business Analysis & Product Consulting',
    h1: 'Business Analysis & Product Consulting',
    seoTitle: 'Business Analysis & Product Consulting (BRD/FRD) | Upscaliq',
    description:
      'Requirements gathering, BRD, FRD, FRS and SRS documentation, use cases, user stories and acceptance criteria that developers and vendors can build from.',
    summary: 'Requirements, product decisions and documentation that developers, vendors and stakeholders can act on.',
    forWho:
      'Founders preparing to brief a development agency, businesses comparing software vendors, and product teams whose backlog is full of tickets nobody fully understands.',
    problem:
      'Vague requirements are the most expensive line in any technology project. They lead to rework, change requests and features that technically meet the brief but do not help anyone. Good business analysis asks the awkward questions early, captures the rules and exceptions, and gives everyone a shared definition of “done”.',
    impact: [
      'Development estimates swing wildly because the scope is open to interpretation.',
      'Edge cases — returns, approvals, role permissions — surface late and expensively.',
      'Vendors and internal teams argue about whether something is a bug or a change request.',
      'Testing is subjective because acceptance criteria were never written.',
    ],
    approachIntro:
      'We document at the level of detail your situation needs — a lean set of user stories for an agile team, or a formal BRD/FRD for a vendor contract.',
    approach: [
      { title: 'Requirements discovery', text: 'Stakeholder workshops, process walkthroughs and review of existing systems and data.' },
      { title: 'Business and functional specifications', text: 'BRD, FRD, FRS or SRS documents with business rules, data fields, roles, permissions and integrations.' },
      { title: 'Use cases and user stories', text: 'Structured stories with acceptance criteria, ready for a backlog or sprint.' },
      { title: 'Prototypes and flows', text: 'Wireframe-level flows and screen lists that make requirements tangible before development.' },
    ],
    deliverables: [
      'Business Requirements Document (BRD)',
      'Functional Requirements Document / Specification (FRD / FRS) or SRS',
      'Use cases and user stories with acceptance criteria',
      'Process flows and role/permission matrix',
      'Wireframe-level screen flows (where useful)',
      'Requirements traceability for testing',
    ],
    process: [
      'Run discovery workshops and review your current process, systems and constraints.',
      'Agree scope, priorities and the documentation format your delivery team needs.',
      'Write and walk through the requirements with business users and technical leads.',
      'Support estimation, answer developer questions and manage changes during build.',
      'Use the acceptance criteria to drive UAT and capture lessons for the next phase.',
    ],
    scope: {
      client: [
        'Stakeholders available for workshops and reviews',
        'Timely sign-off on requirements',
        'Access to existing systems, data samples and documents',
      ],
      excluded: [
        'Software development and testing execution',
        'Project management of your vendor beyond requirements support',
      ],
    },
    caseStudies: ['lead-management-distribution-platform', 'pharma-sales-distribution-workflows'],
    related: ['implementation-consulting', 'mvp-product-development', 'business-process-transformation'],
    industries: ['pharmaceutical', 'manufacturing-industrial', 'saas-technology'],
    faqs: [
      { q: 'What is the difference between a BRD and an FRD?', a: 'A BRD explains what the business needs and why. An FRD describes how the system should behave to meet those needs — screens, rules, data and interactions.' },
      { q: 'Do you write technical architecture documents?', a: 'Our focus is business and functional requirements. We work alongside your architects or development partner, who own the technical design.' },
      { q: 'Can you document an existing system?', a: 'Yes. Reverse-documenting a live system is often the first step before modernising or replacing it.' },
    ],
  },
  {
    slug: 'implementation-consulting',
    kind: 'category',
    division: 'consulting',
    number: '03',
    navTitle: 'Software Implementation Consulting',
    h1: 'Software Implementation Consulting and UAT Support',
    seoTitle: 'Software Implementation Consulting & UAT Support | Upscaliq',
    description:
      'SaaS and business software implementation planning, configuration support, UAT, SOPs, training and adoption — so new systems are actually used after go-live.',
    summary: 'Take new software from signed contract to everyday use, without the usual go-live chaos.',
    forWho:
      'Businesses rolling out a CRM, ERP, field-force, learning or industry-specific platform; and SaaS companies that want a more reliable customer onboarding and implementation process.',
    problem:
      'Go-live is not the finish line. Many implementations technically succeed and practically fail: data is incomplete, users revert to spreadsheets and managers stop trusting the reports. Implementation consulting focuses on the unglamorous work — configuration decisions, data, testing, training and support — that determines whether a system sticks.',
    impact: [
      'Go-live dates slip because configuration decisions and data preparation were left late.',
      'Users find workarounds when training does not reflect their real daily tasks.',
      'Defects reach production because UAT was rushed or unstructured.',
      'The vendor relationship becomes adversarial without clear acceptance criteria.',
    ],
    approachIntro:
      'The founder has spent many years in enterprise SaaS implementation. We bring a tested sequence — and the judgement to know which steps you cannot skip.',
    approach: [
      { title: 'Implementation planning', text: 'Phasing, roles, dependencies, data migration and cut-over planning, with realistic timelines.' },
      { title: 'Configuration and vendor coordination', text: 'Translate business rules into configuration decisions and keep the vendor, IT and business aligned.' },
      { title: 'UAT management', text: 'Test scenarios built from real workflows, defect triage and a clear sign-off process.' },
      { title: 'Training, SOPs and adoption', text: 'Role-based training, SOPs, quick-reference guides and post-go-live adoption reviews.' },
    ],
    deliverables: [
      'Implementation plan and RACI',
      'Configuration decision log',
      'Data migration checklist',
      'UAT scenarios, defect log and sign-off pack',
      'Role-based training material and SOPs',
      'Go-live readiness checklist and hypercare plan',
    ],
    process: [
      'Review the contract scope, your processes and the vendor’s implementation methodology.',
      'Agree phases, owners, configuration principles and go-live criteria.',
      'Design configurations, test scenarios, data templates and training.',
      'Coordinate configuration, run UAT, train users and support go-live.',
      'Track adoption and data quality during hypercare and close remaining gaps.',
    ],
    scope: {
      client: [
        'A named owner and the vendor’s cooperation',
        'Users available for UAT and training',
        'Clean source data, or time to clean it',
      ],
      excluded: ['Software licences and vendor fees', 'Custom development inside the vendor’s product'],
    },
    caseStudies: ['enterprise-elearning-platform', 'pharma-sales-distribution-workflows', 'asset-management-rfid-platform'],
    related: ['business-analysis-documentation', 'business-process-transformation', 'product-technology-solutions'],
    industries: ['pharmaceutical', 'saas-technology', 'manufacturing-industrial'],
    faqs: [
      { q: 'Are you tied to a particular software vendor?', a: 'No. We work on your side, whichever platform you have chosen.' },
      { q: 'Can you help a SaaS company improve its own customer implementations?', a: 'Yes. We can design a repeatable onboarding methodology, templates and handover from sales to delivery.' },
      { q: 'What if our implementation is already in trouble?', a: 'Contact us. A short recovery review can identify what needs to be reset — scope, data, testing or adoption — and what can be salvaged.' },
    ],
  },
  {
    slug: 'sales-enablement-presales',
    kind: 'category',
    division: 'consulting',
    number: '04',
    navTitle: 'Pre-sales & Sales Consulting',
    h1: 'Pre-sales & Sales Consulting for B2B and SaaS Teams',
    seoTitle: 'Pre-sales & Sales Consulting for B2B SaaS | Upscaliq',
    description: 'Sales process and CRM design, pitch decks, product demo strategy, proposals, RFP/RFI responses and presales playbooks that help B2B and SaaS teams explain value and win more deals.',
    summary: 'Pitches, demos, proposals and RFP responses that make your value obvious to buyers.',
    forWho:
      'B2B and SaaS companies whose product is strong but whose sales conversations are not — where demos run long, proposals look like feature lists and RFP responses are rebuilt from scratch every time.',
    problem:
      'Buyers rarely reject a product because of one missing feature. They walk away because they could not connect what they saw to the problem they have. Sales enablement closes that gap: a consistent story, a demo built around the buyer’s workflow and documents that make the decision easy to justify internally.',
    impact: [
      'Demos that tour every screen lose the buyer before the moment that matters.',
      'Every salesperson pitches differently, so win rates depend on who took the call.',
      'Proposals and RFP answers take days to assemble and still miss evaluation criteria.',
      'Product and sales teams disagree about what to emphasise, and the buyer feels it.',
    ],
    approachIntro:
      'This draws directly on the founder’s presales and enterprise SaaS background. We work from your real deals and real buyer questions, not a template.',
    approach: [
      { title: 'Sales process and CRM design', text: 'Map the journey from lead to closed deal, agree stage definitions and exit criteria, and configure a CRM pipeline your team trusts.' },
      { title: 'Pitch and product demo strategy', text: 'Restructure the deck around the buyer’s problem and evidence, and design role-specific demo storylines that show the “aha” workflow early.' },
      { title: 'Proposals, RFP and RFI responses', text: 'Reusable proposal templates and an answer library so responses are faster, consistent and aligned to evaluation criteria.' },
      { title: 'Presales playbook', text: 'Discovery questions, qualification criteria, objection handling and handover to delivery, so knowledge stops living with one person.' },
    ],
    deliverables: [
      'Sales process map with stage definitions and exit criteria',
      'CRM pipeline and reporting recommendations (or configuration with your team)',
      'Restructured sales pitch deck (your brand, our structure and copy)',
      'Demo storyline and talk track for each key buyer role',
      'Proposal template and RFP/RFI answer library',
      'Discovery-question guide and objection-handling sheet',
    ],
    process: [
      'Sit in on (or review recordings of) real calls and demos, and gather recent proposals and RFPs.',
      'Agree the core value story and the buyer roles each asset must serve.',
      'Draft the deck, demo flow, templates and playbook, and review them with sales and product.',
      'Run a walkthrough with the team and use the new assets in live deals.',
      'Collect feedback from the first deals and tighten the material.',
    ],
    tags: ['Sales process & CRM', 'Pitch & demo strategy', 'Proposals & RFPs', 'Presales playbook'],
    scope: {
      client: [
        'Access to recent decks, proposals and call recordings',
        'Time with sales and product for reviews',
        'Your brand assets and any compliance rules',
      ],
      excluded: [
        'Graphic design beyond working within your brand',
        'Selling on your behalf or commission-based arrangements',
      ],
    },
    caseStudies: ['saas-10-day-transformation', 'ai-sales-product-enhancement'],
    related: [
      'marketing-growth-consulting',
      'business-analysis-documentation',
      'ai-integration-product-enhancement',
    ],
    industries: ['saas-technology', 'startups-smes'],
    faqs: [
      { q: 'Is this graphic design?', a: 'No. The focus is the sales argument — structure, messaging and evidence. We work within your brand and can coordinate visual design support where needed.' },
      { q: 'Do you need access to our CRM?', a: 'It helps. With read access we can analyse pipeline data and recommend changes; with your approval we can configure them alongside your team.' },
      { q: 'Can you help with a specific RFP that is due soon?', a: 'Often, yes. Share the deadline when you contact us and we will tell you honestly whether the timeline is workable.' },
      { q: 'Can you work with a very small sales team?', a: 'Yes. Founder-led sales teams often benefit most, because documenting the process is what allows the first sales hires to succeed.' },
    ],
  },
  {
    slug: 'industry-solutions',
    kind: 'category',
    division: 'consulting',
    number: '05',
    navTitle: 'Industry-Specific Business Solutions',
    h1: 'Industry-Specific Business Solutions',
    seoTitle: 'Industry-Specific Business Solutions & Consulting | Upscaliq',
    description:
      'Process, system and product solutions shaped around how pharmaceutical, SaaS, manufacturing and growing SME businesses actually operate.',
    summary: 'Solutions shaped around the workflows, regulations and economics of your industry — not a generic template.',
    tags: ['Pharmaceutical', 'SaaS & technology', 'Manufacturing & industrial', 'Startups & SMEs'],
    objective: 'Faster, lower-risk change because the domain is understood from day one.',
    forWho:
      'Leaders in pharmaceutical sales and distribution, SaaS and technology, manufacturing and industrial operations, and growing SMEs who are tired of explaining how their industry works to every new consultant or vendor.',
    problem:
      'Generic solutions break on industry detail: a field-force app that ignores how stockists actually order, an asset system that cannot handle how equipment moves between sites, a SaaS onboarding flow that ignores how enterprise buyers evaluate. The founder’s experience across pharmaceutical, SaaS, manufacturing and enterprise learning workflows means we start from how your business really runs, and design the process, system or product around it.',
    impact: [
      'Vendors spend the first weeks learning your domain — on your budget.',
      'Off-the-shelf tools force workarounds that quietly become the real process.',
      'Requirements miss industry rules, so problems surface late, in testing or after go-live.',
      'Reporting fails to show the measures your industry actually runs on.',
    ],
    approachIntro:
      'We combine the consulting and product services on this site with industry context, so the first conversation is about your problem rather than your vocabulary.',
    approach: [
      { title: 'Industry workflow mapping', text: 'Map the roles, handoffs, documents and controls specific to your sector — from MR reporting to stockist orders, or asset check-in to audits.' },
      { title: 'Solution fit assessment', text: 'Decide what an off-the-shelf tool can handle, what needs configuration and what justifies a custom build.' },
      { title: 'Domain-aware requirements', text: 'Business rules, data fields, permissions and reports written in your industry’s terms, ready for vendors or developers.' },
      { title: 'Implementation and adoption', text: 'Rollout, UAT and training planned around how your field teams, plants or customer-facing staff actually work.' },
    ],
    deliverables: [
      'Industry-specific current-state and target-state workflow maps',
      'Build / buy / configure recommendation with reasons',
      'Requirements and business rules in your domain’s language',
      'KPI and reporting definitions your industry runs on',
      'Implementation, UAT and adoption plan',
    ],
    process: [
      'Walk through your operations with the people who run them and review existing systems and reports.',
      'Agree the business outcome, constraints and the industry rules that cannot be broken.',
      'Design the target workflow and choose the solution approach.',
      'Specify, implement and test with your vendor, our partners or your team.',
      'Measure adoption and the agreed KPIs after go-live and refine.',
    ],
    scope: {
      client: [
        'Walkthroughs with the people who run operations',
        'Access to current systems, reports and sample data',
        'A decision-maker for build / buy / configure choices',
      ],
      excluded: [
        'Software licences and third-party vendor fees',
        'Regulatory or legal sign-off (we work with your advisers)',
      ],
    },
    caseStudies: ['pharma-sales-distribution-workflows', 'asset-management-rfid-platform', 'enterprise-elearning-platform'],
    related: ['business-process-transformation', 'implementation-consulting', 'saas-custom-product-development'],
    industries: ['pharmaceutical', 'saas-technology', 'manufacturing-industrial', 'startups-smes'],
    faqs: [
      { q: 'Which industries do you work with?', a: 'Our deepest experience is in pharmaceutical sales and distribution, SaaS and technology, manufacturing and industrial operations, and growing SMEs. If your industry is different, tell us — we will say honestly whether our experience is relevant.' },
      { q: 'Is the industry experience Upscaliq’s or the founder’s?', a: 'Much of it comes from the founder’s career before Upscaliq, and our case studies label it clearly as founder experience rather than Upscaliq client work.' },
      { q: 'Do you sell an industry software product?', a: 'No. We are independent: we recommend, configure or build whatever fits your situation, and work with your existing vendors where that is the better option.' },
    ],
  },
  {
    slug: 'marketing-growth-consulting',
    kind: 'category',
    division: 'consulting',
    number: '06',
    navTitle: 'Marketing Strategy & Growth Consulting',
    h1: 'Marketing Strategy & Growth Consulting',
    seoTitle: 'Marketing Strategy & Growth Consulting | Upscaliq',
    description: 'Go-to-market planning, positioning, website and content strategy, SEO/GEO/AEO, campaign planning and analytics for startups, SaaS companies and growing businesses.',
    summary: 'A clear go-to-market plan, a digital presence that explains your value, and a measured path from search and content to qualified enquiries.',
    tags: ['Go-to-market & positioning', 'Website & content strategy', 'SEO, GEO & AEO', 'Campaigns & analytics'],
    objective: 'More qualified enquiries from the right buyers, with marketing spend you can measure.',
    forWho: 'Founders and leadership teams whose offer is sound but whose growth depends on referrals and the founder’s network — and businesses whose website, search visibility or ad spend is not producing enquiries they can trace.',
    problem: 'Most growth problems are a shortage of focus, not effort: an ideal customer that was never written down, a website that describes features instead of outcomes, content published without a plan, and campaigns nobody can connect to revenue. We connect positioning, digital presence, search and measurement into one plan — then help you execute the parts that matter most first.',
    impact: [
      'Prospects who cannot find you in search, or in AI answer tools, shortlist competitors instead.',
      'Visitors leave when your site does not say who you help, what changes for them and what happens next.',
      'Ad and content spend is hard to justify without conversion tracking and pages built for each campaign.',
      'Growth stays dependent on the founder because positioning and messaging live in one person’s head.',
    ],
    approachIntro: 'We plan first and execute second. Strategy, positioning, content structure and SEO are led directly; paid media and specialist creative production are delivered through qualified partners we brief and coordinate.',
    approach: [
      { title: 'Go-to-market and positioning', text: 'Define target segments, ideal customer profile, positioning and the channels most likely to reach the right buyers within your budget.' },
      { title: 'Website and content strategy', text: 'Page architecture, messaging and conversion paths planned before design, plus an editorial plan tied to the questions buyers actually ask.' },
      { title: 'SEO, GEO and AEO', text: 'Technical and on-page SEO, and content that search engines and AI answer tools can understand and represent accurately.' },
      { title: 'Campaigns, landing pages and analytics', text: 'Google and Meta campaign planning with dedicated landing pages, GA4 conversion tracking and honest reporting on what is working.' },
    ],
    deliverables: [
      'Ideal customer profile, segment priorities and positioning summary',
      'Digital presence audit: website, search, content and tracking',
      'Site architecture and page-by-page messaging plan',
      'Prioritised SEO technical and on-page recommendations',
      'Content calendar linked to services and buyer questions',
      'Campaign, landing-page and GA4 conversion-tracking plan',
      'A 90-day growth action plan with owners and measures',
    ],
    process: [
      'Interview leadership, review recent wins and losses, and audit your website, search performance, content and tracking.',
      'Agree the target customer, positioning, priority services and the enquiries you want more of.',
      'Design the messaging, site structure, SEO fixes, content plan and campaign approach.',
      'Implement directly or with delivery partners: pages, content, technical fixes, campaigns and tracking.',
      'Review Search Console and GA4 data monthly and improve what is underperforming.',
    ],
    deliveryNote: 'Paid media execution and specialist creative production are delivered through qualified partners. We will always tell you who is doing what.',
    scope: {
      client: [
        'Access to website, analytics, Search Console and ad accounts',
        'Input on customers, pricing and what makes you different',
        'A budget for media and production where campaigns are in scope',
      ],
      excluded: [
        'Media spend (paid directly by you to the platforms)',
        'Guaranteed rankings, leads or revenue figures',
      ],
    },
    caseStudies: ['saas-10-day-transformation', 'lead-management-distribution-platform'],
    related: ['seo-geo-aeo', 'website-development', 'sales-enablement-presales'],
    industries: ['startups-smes', 'saas-technology'],
    faqs: [
      { q: 'Do you guarantee leads or first-page rankings?', a: 'No, and you should be wary of anyone who does. We agree measurable leading indicators up front — qualified enquiries, conversion rates, search impressions — and report honestly on whether they are moving.' },
      { q: 'Do you run our ads?', a: 'We plan campaigns, landing pages and tracking. Campaign execution is handled by a qualified partner we coordinate, or by your existing agency working from our brief.' },
      { q: 'We already have a website. Do we need a new one?', a: 'Not necessarily. Many sites need better structure, messaging and tracking rather than a rebuild. The audit will tell you which.' },
      { q: 'How long until marketing changes show results?', a: 'Messaging and conversion fixes can show up within weeks; organic search growth typically takes several months of consistent work. We report what is actually changing rather than promising a date.' },
    ],
  },
  {
    slug: 'seo-geo-aeo',
    kind: 'service',
    division: 'consulting',
    parent: 'marketing-growth-consulting',
    navTitle: 'SEO, GEO & AEO',
    h1: 'SEO, GEO & AEO Strategy for Business Visibility',
    seoTitle: 'SEO, GEO & AEO Consultant in Ahmedabad | Upscaliq',
    description:
      'Technical SEO, on-page SEO, local SEO and GEO/AEO content readiness so search engines and AI answer tools can understand, trust and surface your business.',
    summary: 'Be understandable to search engines and answer engines — and useful to the people using them.',
    forWho:
      'B2B and service businesses that are invisible for the searches their buyers make, or that want their expertise represented accurately when buyers ask AI assistants for recommendations.',
    problem:
      'Search has changed. Buyers still use Google, but they increasingly ask answer engines for summaries and shortlists. Both reward the same fundamentals: a technically sound site, a clear description of who you are and what you do, and content that answers real questions directly. GEO (generative engine optimisation) and AEO (answer engine optimisation) are not tricks; they are disciplined content and entity work.',
    impact: [
      'Crawl, indexing or speed problems quietly prevent good pages from ranking.',
      'Thin or overlapping service pages compete with each other instead of with competitors.',
      'Inconsistent company descriptions across the web make it harder for AI systems to describe you accurately.',
      'Buyer questions go unanswered on your site, so they are answered by someone else’s.',
    ],
    approachIntro: 'We prioritise by commercial value: pages that can bring in qualified enquiries come first.',
    approach: [
      { title: 'Technical SEO', text: 'Crawlability, indexing, canonical tags, sitemaps, redirects, structured data, Core Web Vitals and mobile usability.' },
      { title: 'On-page and content SEO', text: 'One clear search intent per page, descriptive titles and headings, internal linking and content that earns its place.' },
      { title: 'GEO and AEO readiness', text: 'Consistent entity information, direct answers under descriptive headings, definitions, checklists and accurate author credentials.' },
      { title: 'Local SEO (where relevant)', text: 'Google Business Profile and location relevance — only for places you genuinely serve.' },
    ],
    deliverables: [
      'Technical SEO audit with prioritised fixes',
      'Keyword and intent map for service and industry pages',
      'On-page recommendations for titles, headings, copy and links',
      'Structured data plan using only accurate, visible facts',
      'GEO/AEO content checklist and FAQ plan',
      'Search Console setup review and monthly reporting template',
    ],
    process: [
      'Crawl the site, review Search Console data and benchmark competitors for your priority topics.',
      'Map keywords and intent to pages and agree the priority list.',
      'Specify technical fixes, content changes and new content briefs.',
      'Implement fixes with your developer or ours, and publish improved content.',
      'Track impressions, clicks and enquiries; refresh content that is close to performing.',
    ],
    caseStudies: ['saas-10-day-transformation'],
    related: ['marketing-growth-consulting', 'website-development', 'saas-custom-product-development'],
    industries: ['startups-smes', 'saas-technology'],
    faqs: [
      { q: 'What is the difference between SEO, GEO and AEO?', a: 'SEO helps your pages rank in traditional search results. GEO and AEO focus on making your content easy for AI-driven answer tools to understand and summarise accurately. The foundations — technical health, clarity and genuinely useful answers — are shared.' },
      { q: 'Can you get us cited by ChatGPT or other AI assistants?', a: 'No one can promise that. We can make your information clear, consistent and well-structured, which improves the chances that it is understood and represented correctly.' },
      { q: 'Do you add review stars or FAQ schema?', a: 'Only where it reflects real, visible content on the page. Fake review or FAQ markup can harm trust and violate search guidelines.' },
    ],
  },
  {
    slug: 'saas-custom-product-development',
    kind: 'category',
    division: 'product',
    number: '01',
    navTitle: 'SaaS & Custom Product Development',
    h1: 'SaaS & Custom Product Development',
    seoTitle: 'SaaS & Custom Software Product Development | Upscaliq',
    description: 'Product strategy, SaaS and custom software development, product enhancement, API integrations and BI dashboards — led by product thinking, delivered with vetted engineering partners.',
    summary: 'Build, extend and connect the software your business runs on — with product decisions made before code is written.',
    tags: ['Product strategy & roadmap', 'SaaS & custom builds', 'Integrations & APIs', 'BI dashboards'],
    objective: 'Software that fits how your business works, built in the right order and maintainable after launch.',
    forWho: 'SaaS companies with a backlog that is not moving the business forward, businesses that have outgrown spreadsheets and off-the-shelf tools, and organisations whose systems do not talk to each other.',
    problem:
      'Most products do not fail on technology. They fail because they solve the wrong problem, try to do too much at once, or are built without a clear link to how customers will use and pay for them. We combine product thinking with delivery management so that what gets built is the right thing, built in the right order.',
    impact: [
      'An MVP that takes a year is no longer minimal — and the market may have moved.',
      'Feature requests from the loudest customer crowd out the improvements that drive retention.',
      'Disconnected systems force manual reconciliation and undermine reporting.',
      'Leadership makes decisions without timely, trustworthy dashboards.',
    ],
    approachIntro:
      'Product strategy, requirements and delivery coordination are led by Upscaliq. Development is delivered with vetted engineering partners under that leadership, so you get product judgement and build capacity together.',
    approach: [
      { title: 'Product strategy and roadmap', text: 'Clarify the users, the business model and the outcomes the product must drive, then prioritise a roadmap around them.' },
      { title: 'SaaS and custom software development', text: 'Web and mobile applications built in short iterations with regular demos, acceptance testing and clear ownership of decisions.' },
      { title: 'Product enhancement and modernisation', text: 'Find the workflows worth improving first using usage data, support tickets and customer feedback — then redesign and rebuild them.' },
      { title: 'Integrations and BI dashboards', text: 'Connect systems through APIs, define the KPIs leadership needs and build dashboards people actually use.' },
    ],
    deliverables: [
      'Product vision, user personas and prioritised roadmap',
      'Product requirements and user stories with acceptance criteria',
      'Solution and technology recommendation in plain language',
      'Web or mobile application build (via delivery partners, under our product leadership)',
      'Integration specifications and data flow maps',
      'KPI definitions and dashboard designs',
    ],
    process: [
      'Understand the business goal, users, current systems and constraints.',
      'Define scope, success measures and the smallest version worth building.',
      'Design flows, prototypes and requirements; select the right technology approach.',
      'Coordinate development in short iterations with regular demos and acceptance testing.',
      'Measure usage after launch and prioritise the next round of improvements.',
    ],
    deliveryNote:
      'Engineering is delivered through vetted development partners managed by Upscaliq. We are transparent about the team working on your product.',
    scope: {
      client: [
        'A product owner who can make scope decisions quickly',
        'Access to users or customers for feedback',
        'Hosting accounts and third-party services in your name',
      ],
      excluded: [
        'Ongoing hosting and infrastructure costs',
        'Support and maintenance after launch unless agreed separately',
      ],
    },
    caseStudies: ['ai-sales-product-enhancement', 'asset-management-rfid-platform', 'enterprise-elearning-platform'],
    related: ['mvp-product-development', 'business-analysis-documentation', 'ai-integration-product-enhancement'],
    industries: ['startups-smes', 'saas-technology', 'manufacturing-industrial'],
    faqs: [
      { q: 'Do you build the software yourselves?', a: 'Product strategy, requirements, UX direction and delivery management are led by Upscaliq. Engineering is delivered by vetted partners working under that leadership. We will introduce the team before work starts.' },
      { q: 'Which technologies do you use?', a: 'We choose based on your needs, budget and long-term maintainability rather than a fixed stack. We will explain the trade-offs in plain language.' },
      { q: 'Can you take over an existing product?', a: 'Yes. We usually start with a short product and code-health review to understand what is worth keeping, improving or replacing.' },
      { q: 'Do you build business intelligence dashboards?', a: 'Yes. We start with the decisions the dashboard should support, define the KPIs and data sources, then design and build the reports.' },
    ],
  },
  {
    slug: 'mvp-product-development',
    kind: 'category',
    division: 'product',
    number: '02',
    navTitle: 'MVP Development & Prototyping',
    h1: 'MVP Development & Prototyping',
    seoTitle: 'MVP Development, Product Discovery & Prototyping | Upscaliq',
    description:
      'Product discovery, MVP scoping, prototyping and development for startups and SaaS companies — plus enhancement and modernisation of existing products.',
    summary: 'Go from idea to a focused, testable product — or make an existing product work harder.',
    forWho:
      'Startup founders turning an idea into a first product, and SaaS teams that need to modernise workflows, improve UX or add capabilities without losing focus.',
    problem:
      'The hardest part of an MVP is deciding what not to build. Founders often arrive with a feature list; what they need is a sharp hypothesis about a user, a problem and the smallest product that proves it. For existing products, the challenge is similar: separating the enhancements that move adoption and revenue from the ones that just add complexity.',
    impact: [
      'Overscoped MVPs burn runway before learning anything from real users.',
      'Prototypes skipped to “save time” lead to expensive changes after development.',
      'Existing products accumulate features while core workflows remain awkward.',
      'Development partners struggle when product decisions are not made quickly and clearly.',
    ],
    approachIntro: 'We act as your product lead: making scope decisions explicit, prototyping early and keeping development tied to outcomes.',
    approach: [
      { title: 'Product discovery', text: 'User interviews, problem framing, competitor review and a clear value hypothesis.' },
      { title: 'MVP scope and roadmap', text: 'A ruthlessly prioritised feature set, release plan and success measures for the first version.' },
      { title: 'Prototype and validation', text: 'Clickable prototypes tested with real users before a line of production code is written.' },
      { title: 'Development and enhancement', text: 'Coordinated build with delivery partners; for existing SaaS products, workflow and UX modernisation.' },
    ],
    deliverables: [
      'Problem statement, personas and value hypothesis',
      'MVP feature scope with “now / next / later” roadmap',
      'Clickable prototype and user feedback summary',
      'Product requirements and user stories',
      'Release plan and success metrics',
      'Coordinated build and acceptance testing',
    ],
    process: [
      'Interview target users and stakeholders; review competitors and any existing product.',
      'Define the value hypothesis, MVP scope and success measures.',
      'Prototype key flows and test them with users.',
      'Build in short iterations with our delivery partners and demo progress regularly.',
      'Launch to early users, measure behaviour and prioritise the next release.',
    ],
    deliveryNote: 'Development is delivered through vetted engineering partners under Upscaliq’s product leadership.',
    scope: {
      client: [
        'Founder or product-owner time each week',
        'Introductions to target users for interviews and testing',
        'A realistic budget range so scope can match it',
      ],
      excluded: [
        'Fundraising or investor introductions',
        'Building every feature on the wish list in version one',
      ],
    },
    caseStudies: ['ai-sales-product-enhancement', 'enterprise-elearning-platform'],
    related: ['saas-custom-product-development', 'business-analysis-documentation', 'website-development'],
    industries: ['startups-smes', 'saas-technology'],
    faqs: [
      { q: 'How much does an MVP cost?', a: 'It depends entirely on scope. That is why we recommend a paid discovery phase first: it produces a defined scope and a realistic estimate instead of a guess.' },
      { q: 'Should we build mobile or web first?', a: 'It depends on where and how your users will use the product. Discovery answers this; many B2B MVPs start as responsive web apps.' },
      { q: 'Can you help us improve an existing SaaS product?', a: 'Yes. We review usage, support tickets and customer feedback to find the workflows worth modernising first.' },
    ],
  },
  {
    slug: 'ai-integration-product-enhancement',
    kind: 'category',
    division: 'product',
    number: '03',
    navTitle: 'AI Integration & Product Enhancement',
    h1: 'AI Consultancy Company in India',
    seoTitle: 'AI Consultancy Company in India | Upscaliq',
    description: 'Upscaliq is an AI consultancy company in India. We assess AI readiness, integrate AI into products and train teams, with a 10-day AI programme.',
    summary: 'Put AI to work where it pays off: inside your product, across your teams’ daily work, and with the right human oversight.',
    tags: ['AI readiness & use cases', 'AI in your product', 'Tool rationalisation', 'Team AI training'],
    objective: 'Reduce repetitive work, increase operational capacity and improve decision support.',
    forWho:
      'Teams that know AI could help but are unsure where to start, companies paying for many AI tools with little to show for it, and product companies that want to add AI to what they already sell.',
    problem:
      'AI adoption usually fails at implementation, not technology. Teams subscribe to tools without changing how work is done, automate the wrong steps, or remove human review where it matters. We start from your workflows, identify where AI genuinely helps, and design the review and approval points that keep quality and accountability intact.',
    impact: [
      'Tool sprawl: overlapping AI subscriptions with no shared practice or measurable benefit.',
      'Skilled people spend hours on drafting, summarising and data entry that could be assisted.',
      'Uncontrolled AI output reaches customers without review, creating risk.',
      'Products fall behind competitors who use AI to make core workflows faster.',
    ],
    approachIntro:
      'We focus on business workflows rather than technology for its own sake — and every automation we design includes a clear point where a person reviews or approves.',
    approach: [
      { title: 'AI readiness and use-case assessment', text: 'Map workflows by department, score opportunities by value and risk, and rationalise overlapping AI tools.' },
      { title: 'AI features in your product', text: 'Design and specify AI capabilities — assistants, summaries, recommendations, smart search — that make your product’s core workflows faster.' },
      { title: 'Integration with your systems', text: 'Connect AI to the tools where work happens, with clear rules on data, permissions and the points where a person must approve.' },
      { title: 'Adoption and team training', text: 'Hands-on, role-specific training built around each team’s real tasks, plus usage guidelines covering data, privacy and review.' },
    ],
    deliverables: [
      'AI opportunity map by department, scored by value and risk',
      'AI tool rationalisation recommendations',
      'Automation designs with human-in-the-loop checkpoints',
      'Implemented workflows or agent pilots (with partners where needed)',
      'Role-specific AI training sessions and playbooks',
      'Usage guidelines covering data, privacy and review',
    ],
    process: [
      'Review workflows, current tools and data sensitivities with each team.',
      'Prioritise use cases and agree how success will be measured.',
      'Design automations, agent workflows and review checkpoints.',
      'Pilot with one team, train users and refine before scaling.',
      'Measure time saved and quality, then extend to the next workflow.',
    ],
    offer: {
      id: '10-day-programme',
      title: 'The 10-day AI transformation programme',
      intro: 'A fixed-scope programme for small and mid-sized teams that want AI in daily use quickly. It is one specific offer — every other engagement is scoped to your needs and timeline.',
      points: [
        'Department-by-department review of workflows and current AI tools',
        'Live, hands-on AI training built around each team’s real tasks',
        'AI tool rationalisation to cut overlapping subscriptions',
        'Process gaps and quick wins documented for leadership',
        'Role-specific AI workflows each team keeps using afterwards',
      ],
      caseStudy: 'saas-10-day-transformation',
    },
    scope: {
      client: [
        'Clarity on which data may and may not be shared with AI tools',
        'Team members available for training sessions',
        'Product and engineering access where AI features are in scope',
      ],
      excluded: [
        'AI tool subscriptions and model usage costs',
        'Automated decisions without human review where risk is significant',
      ],
    },
    caseStudies: ['saas-10-day-transformation', 'ai-sales-product-enhancement'],
    related: ['ai-workflow-automation', 'saas-custom-product-development', 'business-process-transformation'],
    industries: ['saas-technology', 'startups-smes', 'pharmaceutical'],
    faqs: [
      { q: 'What does an AI consultancy company do?', a: 'It helps a business decide where AI is worth using, then puts it into practice. At Upscaliq that means assessing your workflows, choosing use cases and tools, adding AI to products and processes, and training your team, with a person reviewing the output where it matters.' },
      { q: 'Will AI replace our staff?', a: 'Our focus is removing repetitive work so people can spend time on judgement, customers and decisions. Human review remains part of every workflow we design.' },
      { q: 'Is our data safe?', a: 'We assess data sensitivity before recommending any tool, prefer business-grade tools with appropriate data controls, and document what may and may not be shared.' },
      { q: 'We already use ChatGPT. What more can you do?', a: 'Most teams use AI ad hoc. We turn it into repeatable workflows with templates, integrations, review steps and measurable outcomes.' },
      { q: 'Do you offer AI training on its own?', a: 'Yes. Role-specific, hands-on training for teams such as sales, presales, marketing, QA, design and operations is available as a standalone engagement.' },
    ],
  },
  {
    slug: 'ai-workflow-automation',
    kind: 'category',
    division: 'product',
    number: '04',
    navTitle: 'Business Workflow Automation',
    h1: 'AI Automation Consultant in Ahmedabad',
    seoTitle: 'AI Automation Consultant in Ahmedabad | Upscaliq',
    description:
      'AI automation consultant in Ahmedabad. We design and build business workflow automation and AI agents, with human approval, for sales and operations.',
    summary: 'AI-assisted workflows with human approval built in — from pilot to everyday use.',
    forWho:
      'Operations, sales and support teams with high-volume, repetitive work — lead research, document drafting, data entry, triage and reporting — that still needs human judgement at key points.',
    problem:
      'The value of AI comes from changing a workflow, not from opening a chat window. That means connecting AI to the systems where work happens, defining what the AI may do on its own, and deciding where a person must review or approve. Done well, it reduces effort without lowering quality or accountability.',
    impact: [
      'Repetitive drafting and data handling consume hours of skilled people’s time each week.',
      'Ad-hoc AI use produces inconsistent output and unclear accountability.',
      'Automations built without review steps can send incorrect information to customers.',
      'Pilots never scale because they were not designed around the real process.',
    ],
    approachIntro: 'We pick one valuable workflow, prove it works with real users, and only then extend it.',
    approach: [
      { title: 'Workflow selection', text: 'Identify high-volume, well-understood tasks where AI assistance is low-risk and measurable.' },
      { title: 'Automation design', text: 'Define inputs, AI steps, business rules, integrations and the human approval checkpoint.' },
      { title: 'Build and pilot', text: 'Implement with no-code/low-code tools or custom integration via partners, and pilot with one team.' },
      { title: 'Adoption and governance', text: 'Train users, document guidelines, monitor quality and agree who owns the workflow.' },
    ],
    deliverables: [
      'Workflow assessment and selected pilot use case',
      'Automation design with human-in-the-loop checkpoints',
      'Working pilot automation or AI agent',
      'User guide and review guidelines',
      'Quality and time-saving measurement plan',
      'Scale-up recommendations',
    ],
    process: [
      'Observe the workflow and measure how long it takes today.',
      'Agree the pilot scope, guardrails and success measures.',
      'Design the automation, prompts, integrations and approval steps.',
      'Build, pilot and train the team.',
      'Compare results with the baseline and decide whether to scale.',
    ],
    scope: {
      client: [
        'A workflow owner and baseline measures (time, volume, errors)',
        'Access to the systems the workflow touches',
        'Reviewers for the human-approval step',
      ],
      excluded: ['Automation platform subscriptions', 'Replacing human approval on high-risk steps'],
    },
    caseStudies: ['ai-sales-product-enhancement', 'saas-10-day-transformation'],
    related: [
      'ai-integration-product-enhancement',
      'business-process-transformation',
      'implementation-consulting',
    ],
    industries: ['saas-technology', 'startups-smes', 'pharmaceutical'],
    faqs: [
      { q: 'Do you work with businesses in Ahmedabad and Gujarat?', a: 'Yes. Upscaliq is based on Shahibaug Road, Ahmedabad, and works with businesses in the city, across Gujarat and the rest of India, and internationally. It starts with a free 30-minute discovery call.' },
      { q: 'What is human-in-the-loop AI?', a: 'It means the AI prepares work — a draft, a summary, a recommendation — and a person reviews and approves it before it is sent or acted on.' },
      { q: 'Do we need developers to run the automations?', a: 'Not always. Many workflows can run on no-code or low-code platforms your team can maintain. More complex integrations are built with our partners.' },
      { q: 'How do you measure success?', a: 'We record a baseline before the pilot — time taken, error rate, volume handled — and compare it after the pilot with the same measures.' },
    ],
  },
  {
    slug: 'website-development',
    kind: 'category',
    division: 'product',
    number: '05',
    navTitle: 'Website & Digital Product Development',
    h1: 'Website & Digital Product Development',
    seoTitle: 'Website & Digital Product Development | Upscaliq',
    description:
      'Conversion-focused business websites with clear content structure, technical SEO, fast performance, accessible design and working lead capture.',
    summary: 'Websites built to explain your value and generate enquiries — fast, accessible and search-ready.',
    forWho:
      'Businesses launching, rebranding or outgrowing a website that looks fine but does not explain what they do, rank for relevant searches or produce enquiries.',
    problem:
      'Most business websites are designed from the homepage out, with services squeezed in later. We build from the buyer in: what they need to understand, what would make them trust you, and what the next step should be. The result is a site with clear service pages, solid technical foundations and lead capture that actually reaches your inbox.',
    impact: [
      'A slow or confusing site loses visitors before they reach your services.',
      'Single-page or thin websites give search engines little to rank.',
      'Forms that fail silently mean enquiries are lost without anyone knowing.',
      'Sites that are hard to update quickly go out of date.',
    ],
    approachIntro: 'Strategy, structure, copy direction and SEO are led by Upscaliq; design and development are delivered with our partners or directly, depending on scope.',
    approach: [
      { title: 'Content strategy and structure', text: 'Sitemap, page templates and messaging built around your services, industries and buyer questions.' },
      { title: 'Design and build', text: 'Responsive, accessible design with a reusable component system and fast, crawlable pages.' },
      { title: 'Technical SEO built in', text: 'Metadata, canonical tags, sitemaps, structured data and performance from day one.' },
      { title: 'Lead capture and analytics', text: 'Working forms, booking links, WhatsApp and call tracking, and GA4 conversion events.' },
    ],
    deliverables: [
      'Sitemap and page-by-page content plan',
      'Responsive design and component library',
      'Built and tested website with CMS or editable content',
      'On-page and technical SEO setup',
      'Working forms and conversion tracking',
      'Launch checklist, Search Console setup guidance and handover',
    ],
    process: [
      'Review your business, competitors, current site and analytics.',
      'Agree sitemap, messaging and the conversion actions that matter.',
      'Design page templates and components; draft or refine copy.',
      'Build, test on real devices, configure forms and tracking, then launch.',
      'Monitor Search Console and conversions after launch and improve key pages.',
    ],
    scope: {
      client: [
        'Content input, approvals and brand assets',
        'Domain, hosting and analytics access',
        'A named person to own the site after launch',
      ],
      excluded: ['Ongoing content writing unless agreed', 'Paid media and advertising spend'],
    },
    caseStudies: ['saas-10-day-transformation'],
    related: ['marketing-growth-consulting', 'seo-geo-aeo', 'mvp-product-development'],
    industries: ['startups-smes', 'saas-technology', 'manufacturing-industrial'],
    faqs: [
      { q: 'Which platform do you build on?', a: 'We recommend based on how you will maintain the site — a static site for speed and security, or a CMS such as WordPress or Webflow when your team will edit content frequently.' },
      { q: 'Do you write the content?', a: 'We create the structure and copy direction and can write the copy with input from you. Your expertise and approval are essential for accuracy.' },
      { q: 'Will the site be mobile-friendly and fast?', a: 'Yes. We design mobile-first and test performance and Core Web Vitals before launch.' },
    ],
  },
];

export const categories = services.filter((s) => s.kind === 'category');
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const childrenOf = (parent: string) => services.filter((s) => s.parent === parent);
export const categoriesOf = (division: DivisionSlug) => categories.filter((s) => s.division === division);
export const getDivision = (slug: DivisionSlug) => divisions.find((d) => d.slug === slug)!;
