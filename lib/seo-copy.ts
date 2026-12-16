import {offerDetails} from "./offers";
/**
 * Per-route search metadata.
 *
 * Titles and descriptions are unique per route — no service page inherits
 * another's wording. Keyword clusters record the search intent each page is
 * written against; they are documentation for future edits, not text that gets
 * stuffed into the page.
 */

export type RouteSeo = {
  metaTitle: string;
  metaDescription: string;
  searchIntent: string;
  primaryKeywords: string[];
  secondaryKeywords: string[];
};

export const SERVICE_SEO: Record<string, RouteSeo> = {
  "3d-modeling-for-games": {
    metaTitle: "3D Modeling for Games in Blender | XIYÀTO",
    metaDescription: "Explore Blender game props and vehicles, compare wireframes and levels of detail, and request a quote for custom 3D models in FBX or GLB.",
    searchIntent: "Who can model game props and vehicles in Blender to a specific triangle budget?",
    primaryKeywords: ["3D modeling for games", "Blender game assets"],
    secondaryKeywords: ["game prop modeling", "vehicle modeling", "low poly modeling"],
  },
  "cad-technical-production": {
    metaTitle: "CAD Drafting Services for Architecture & Interiors | XIYÀTO",
    metaDescription: "CAD drafting for architects and fit-out teams. Send marked PDFs or sketches and receive editable DWG files and plotted sheets for approval.",
    searchIntent: "Can I hire an outsourced CAD drafting partner to turn our sketches and marked-up PDFs into coordinated, editable AutoCAD DWG drawing sets our team can issue?",
    primaryKeywords: ["CAD drafting services", "outsourced CAD drafting", "interior CAD drafting", "AutoCAD drafting services", "architectural drafting services", "CAD drafting company"],
    secondaryKeywords: ["interior technical drawings", "joinery shop drawings", "reflected ceiling plans", "millwork drafting services", "floor plan drafting", "editable DWG drawings", "PDF to CAD conversion", "fit-out drawing packages"],
  },
  "b2b-lead-generation": {
    metaTitle: "B2B Marketing & Lead Generation Agency | XIYÀTO",
    metaDescription: "Scope a buyer list by sector and market. Review a redacted sample first. Lead files start at USD $20 and marketing support at USD $50.",
    searchIntent: "Who can build a verified B2B prospect list with direct decision-maker contact details for our commercial sales team?",
    primaryKeywords: ["B2B lead generation services", "B2B lead generation agency", "outbound lead generation services", "B2B prospecting services", "prospect research services", "lead list building services"],
    secondaryKeywords: ["decision maker research", "ICP research services", "verified B2B leads", "target account research", "sales qualified lead generation", "commercial lead research", "B2B contact research", "account based prospecting"],
  },
  "market-intelligence-research": {
    metaTitle: "Market Intelligence & Commercial Research | XIYÀTO",
    metaDescription: "Commercial market intelligence for new markets, buyers and opportunities: competitor analysis, territory mapping and distributor discovery.",
    searchIntent: "Who can research a new commercial market, map competitor landscapes, identify distributors and buyers, and give our leadership actionable commercial intelligence?",
    primaryKeywords: ["market intelligence services", "B2B market intelligence", "market research services", "commercial market research", "market entry research", "competitor research services"],
    secondaryKeywords: ["buyer research services", "distributor identification services", "industry intelligence services", "trade intelligence services", "Middle East market intelligence", "territory research services", "competitor landscape analysis", "wholesale market mapping"],
  },
  "visualisation-image-production": {
    metaTitle: "3D Visualisation for Interiors & Furniture | XIYÀTO",
    metaDescription: "See interior renders, furniture CGI and original studies. Share plans and finishes for a quote. Simple 3D views start at USD $10 per image.",
    searchIntent: "Who can turn my architectural plans, interior layouts, or furniture specifications into photorealistic 3D rendering and CGI for client presentations and marketing?",
    primaryKeywords: ["3D rendering services", "architectural visualization services", "3D visualisation services", "interior rendering services", "photorealistic 3D rendering", "product visualization services"],
    secondaryKeywords: ["furniture rendering services", "property CGI services", "interior design rendering", "luxury interior rendering", "exterior visualization services", "architectural CGI studio", "3D architectural rendering", "commercial interior rendering", "graphic design for brochures and presentations"],
  },
  "ai-video-production": {
    // "ai video production agency" is the site's top search impression; the
    // page never said "agency" before.
    metaTitle: "AI Video Production for Furniture & Interiors | XIYÀTO",
    metaDescription: "Watch seven product films and interior walkthroughs. Send stills and a brief for an edited reel from USD $25. Confirm the length and aspect ratio first.",
    searchIntent: "Who can produce and edit cinematic commercial AI video for our brand, product launch, showroom, or architectural campaign across social and web formats?",
    primaryKeywords: ["AI video production services", "AI video production agency", "commercial video production", "generative AI video production", "AI product video production", "cinematic video production"],
    secondaryKeywords: ["AI video editing services", "brand film production", "showroom walkthrough video", "AI commercial video production", "social media video production", "short form video production", "AI campaign video production", "product launch video"],
  },
  "website-design-development": {
    metaTitle: "Website Redesign & Development for Studios | XIYÀTO",
    metaDescription: "Responsive websites for studios, brands and B2B companies. Redesigns from USD $250 and full design and development from USD $500. See our work.",
    searchIntent: "Who can design and build a bespoke, responsive Next.js portfolio or business website for our architecture studio, interior practice, or B2B brand?",
    primaryKeywords: ["website design and development services", "B2B website design", "custom website development", "website design for architects", "portfolio website design", "responsive website development"],
    secondaryKeywords: ["architecture firm website design", "interior design website development", "technical SEO website development", "Next.js website development", "high converting website development", "website development company", "design studio website", "performance optimized website"],
  },

  // Backward compatibility mappings for legacy routes and components
  "growth-marketing-b2b": {
    metaTitle: "B2B Marketing & Lead Generation Agency | XIYÀTO",
    metaDescription: "Scope a buyer list by sector and market. Review a redacted sample first. Lead files start at USD $20 and marketing support at USD $50.",
    searchIntent: "Who can build a verified B2B prospect list with direct decision-maker contact details for our commercial sales team?",
    primaryKeywords: ["B2B lead generation services", "B2B lead generation agency", "outbound lead generation services"],
    secondaryKeywords: ["decision maker research", "ICP research services", "verified B2B leads"],
  },
  "video-ai-film-editing": {
    // "ai video production agency" is the site's top search impression; the
    // page never said "agency" before.
    metaTitle: "AI Video Production for Furniture & Interiors | XIYÀTO",
    metaDescription: "Watch seven product films and interior walkthroughs. Send stills and a brief for an edited reel from USD $25. Confirm the length and aspect ratio first.",
    searchIntent: "Who can produce and edit cinematic commercial AI video for our brand, product launch, showroom, or architectural campaign across social and web formats?",
    primaryKeywords: ["AI video production services", "AI video production agency", "commercial video production"],
    secondaryKeywords: ["AI video editing services", "brand film production", "showroom walkthrough video"],
  },
  "automation-workflow-systems": {
    metaTitle: "AI & Workflow Automation Agency, from $50 | XIYÀTO",
    metaDescription: "AI and workflow automation agency: connect forms, inboxes, CRM and reporting, with AI steps for summaries, triage and drafts, plus human review. From $50.",
    searchIntent: "Who can map how my business actually runs and automate the repetitive parts of it, from lead management and outreach to reporting?",
    primaryKeywords: ["workflow automation services", "custom workflow systems", "business process automation"],
    secondaryKeywords: ["lead management workflow", "automated follow-up systems", "CRM-ready prospect data"],
  },
};

for(const [slug,d] of Object.entries(offerDetails)){
 if(!SERVICE_SEO[slug] || slug==="automation-workflow-systems") SERVICE_SEO[slug]={metaTitle:d.title+" | XIYÀTO",metaDescription:d.summary,searchIntent:d.question,primaryKeywords:[d.title],secondaryKeywords:[]};
}
export const ROUTE_SEO = {
  home: {
    // Leads with the core discipline and carries the plain spelling: people
    // type "xiyato" without the accent, and Google corrected that to other
    // words while the plain form barely appeared on the site.
    metaTitle: "3D Visualisation & Film Studio (Xiyato), UK & India | XIYÀTO",
    metaDescription: "Xiyato (XIYÀTO) is a founder-led 3D visualisation and film studio for interior designers, architects and furniture brands. UK-facing, production in India.",
  },
  work: {
    metaTitle: "Website, CAD, Film & Data Portfolio",
    metaDescription: "Explore website builds, store designs, CAD drawings, 3D interiors, films and data studies. Inspect the work and request a quote for a similar project.",
  },
  services: {
    metaTitle: "Creative, Engineering & Data Services",
    metaDescription: "Choose a website, CAD set, render, film or technical data project. Compare deliverables, starting prices and independent demonstrations.",
  },
  company: {
    metaTitle: "Independent Design & Data Studio",
    metaDescription: "Meet the founder of XIYÀTO. Remote design, technical drawing and data projects with a UK contact line and production in India.",
  },
  people: {
    metaTitle: "Founder, Xiyato Saanvi",
    metaDescription: "Xiyato Saanvi founded XIYÀTO and leads production in every discipline. Learn how we agree the scope, check files and review handover with you.",
  },
  careers: {
    metaTitle: "Careers & Talent Network",
    metaDescription: "There are no current staff vacancies at XIYÀTO. Independent specialists can share their portfolio for future project collaborations.",
  },
  contact: {
    metaTitle: "Contact & Project Enquiries",
    metaDescription: "Describe your project, deadline and deliverables for a quote. Use the form, email or WhatsApp. Agree secure access before sharing sensitive material.",
  },
} as const;
