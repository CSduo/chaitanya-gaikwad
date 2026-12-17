import type { OfferSlug } from "@/lib/offers";

// Long-form copy belongs only in the four existing service disclosures.
type Answers = { input: string; check: string; limit: string; answer: string };
export const serviceAnswers: Partial<Record<OfferSlug, Answers>> = {
  "website-design-development": {
    input: "Tell us what a good enquiry looks like for your business. A design studio may need a portfolio that leads to a project brief. An exporter may need buyers to find a product sheet and ask for a quote. Send your current URL, two examples of your content and the markets you want to reach.",
    check: "We build one sample page around a task your buyers need to complete. For a Gulf catalogue, that might mean testing an Arabic product name and a right-to-left enquiry form. For an Indian exporter selling in Europe, it might mean carrying the product code from a specification sheet into a quote request. You can try the whole route on your phone.",
    limit: "Redesigns start at USD 250 and new websites at USD 500. The quote lists the pages, functionality, review rounds and launch support. Tell us if you need a store, a migration or ongoing maintenance. Hosting, domain registration, subscriptions and paid plugins are separate.",
    answer: "Yes. We list the pages people already visit, match each to its new address and test the redirects on a preview. Together we check important links, forms and downloads. Before switching over, we agree how to restore the previous version if a launch check fails.",
  },
  "3d-modeling-for-games": {
    input: "Tell us what the player sees and how close the camera gets. Share a reference you can use, the asset list, game engine, target platform and unit scale. Include any limits on triangles, texture resolution or materials so we can plan the Blender model around your scene.",
    check: "We check the silhouette at gameplay distance before adding fine detail. We inspect the mesh and UV layout, then reimport the export to check scale, pivots, normals and materials. Your artist can review the model in context before we repeat those choices across a set.",
    limit: "Asset count, modelling detail and texture work shape the quote. A prop seen across a room needs a different budget from one the player can inspect up close. Tell us if you also need collision meshes, extra levels of detail or testing in your engine.",
    answer: "Yes. Choose a prop that represents the surfaces, scale and level of detail you need. Once you have tried the export in your scene, we can use the approved proportions, material treatment and export settings as a reference for the remaining assets.",
  },
  "graphic-design": {
    input: "Send the product photos or artwork you can use, your brand files and the approved product names. Tell us where the designs will appear. A catalogue for a trade show, a shop banner and a mobile ad each need a different crop and amount of text.",
    check: "We start with one layout at its actual display or print size. You can judge the headline, product detail and call to action before we adapt it for other formats. We check names, prices and image crops against your approved list on every export.",
    limit: "Tell us how many products, layouts, languages and sizes you need. We separate the cost of the first design from the work of adapting it. If you need photography, licensed imagery, editable files or print production, we agree those costs before starting.",
    answer: "Yes. We can build a campaign around your existing photography, illustrations or renders. Share the highest resolution files you have and confirm where you can use them. We flag any image that will lose detail in print and suggest a crop or a smaller placement.",
  },
  "ecommerce-development": {
    input: "Share the platform, a small product export and your categories, images, prices and variants. Include one complicated item, such as a chair with several finishes and sizes. Tell us which countries you sell to and who will update the shop after launch.",
    check: "We follow a buyer from collection filters to product selection and basket review. We check how prices, images and availability change with each variant, including unavailable combinations. Your team can also try a catalogue update and see how it appears on a phone.",
    limit: "We quote storefront design and catalogue work by page type, product volume and data quality. For ongoing store management, tell us how often collections, offers and stock change. Checkout, shipping rules, stock synchronisation and subscriptions need their own agreed tests.",
    answer: "Yes. A single collection lets us agree how to name variants, organise filters and present photography. You can review the shopping experience and the work involved in maintaining those products before we apply the same approach to the full catalogue.",
  },
  "cad-technical-production": {
    input: "Send the latest marked-up plan, key dimensions, units and a sample sheet from your drawing set. Include the title block, layer standard and issue date. For joinery, flag any hardware, clearances or site dimensions that still need confirmation.",
    check: "For a fit-out package, we start with one room. We match your layer names, title block and revision codes, then cross-check the plan against the elevations and joinery details. Your team marks up a review PDF. We carry approved corrections into the DWG and flag any site dimensions that still need confirmation.",
    limit: "Sheet count, drawing scale, detail density and the condition of the source files determine the quote. We agree the editable DWG and PDF deliverables and revision rounds in advance. Your appointed professional verifies site measurements, compliance and suitability before construction.",
    answer: "Yes. A PDF or measured sketch can be enough if it includes a reliable scale or known dimensions. Point out any areas that have changed since the sketch was made. If you need DXF, tell us which software and version your team uses so we can check compatibility.",
  },
  "visualisation-image-production": {
    input: "Send a measured plan or model, the finishes you are considering and a short list of views. Tell us what the image should help someone decide. Choosing stone for a kitchen calls for a closer view than presenting the room layout to a client.",
    check: "You approve the camera position first. For a showroom, we check how the finishes look in the proposed lighting. For a furniture catalogue, we keep the angle and scale consistent across the collection so buyers can compare pieces. You review a preview before we export the agreed sizes.",
    limit: "The USD 10 starting rate covers one simple agreed view. We review the source model before quoting any additional modelling, alternative finishes, extra angles or high-resolution print work. For recurring batches, send a typical room list so we can agree the review schedule.",
    answer: "Yes. We hold the camera, lighting and surrounding materials steady and change only the selected finish. You can compare two woods or fabrics in the same setting. We label the options with your sample names so feedback goes back to the right version.",
  },
  "ai-video-production": {
    input: "Send the product images, renders or footage you have permission to use, along with the key message and intended audience. For a social ad, tell us the placement, length and action you want viewers to take. For a walkthrough, mark the route and spaces that matter.",
    check: "We test one shot against your product photos before editing the full ad. For a Gulf launch, send approved Arabic and English captions so we can check reading order and timing in each cut. For a European campaign, we test the longest translated headline on a phone and keep the product and price in view.",
    limit: "The starting price covers a short reel with an agreed number of shots. We quote extra scenes, alternate openings, voiceover, music rights and additional language versions separately. Tell us if you need a vertical ad, a square feed cut and a widescreen presentation from the same material.",
    answer: "Yes, if you have the rights to use it. We check resolution and decide which details must remain exact. A still can support a gentle camera move. A larger change of viewpoint may need the original model or another render to keep the product accurate.",
  },
  "b2b-lead-generation": {
    input: "Tell us what you sell, the territory you cover and which companies are a good fit. Give an example of an ideal buyer and one you would exclude. For a materials supplier, the difference between an interior specifier and a reseller can change the entire shortlist.",
    check: "We agree a few sample records and the evidence needed for each match. We check public business sources, remove duplicates and include a source link with the reason for inclusion. Your sales team can see why a company made the list and which details still need checking.",
    limit: "We price the research by market, number of records, required fields and depth of verification. Campaign copy and launch support can be scoped separately. Your team approves outreach and checks permissions. A listing describes a possible fit and carries no promise of interest or sales.",
    answer: "The redacted samples show how we organise territories, business categories and supporting evidence. Before a larger assignment, we can agree a pilot with a review date and rejection rules. Your feedback on the first records helps refine the remaining search.",
  },
  "data-analytics": {
    input: "Start with the decision the dashboard needs to support. For example, an operations manager may want to know which orders arrived late and whether the same pattern occurs each month. Share the field names, a synthetic sample and the definition your team uses for an on-time delivery.",
    check: "We agree how to count an order, a customer and a payment before combining tables. We then compare the dashboard totals with a separate calculation. The metric definitions and exclusions travel with the report so a colleague can check how a number was produced.",
    limit: "The quote depends on the number of sources, measures and views, along with the work needed to reconcile them. We can begin with one question and a file-based dashboard. Forecasts and licensed business intelligence connectors need a separate assessment.",
    answer: "We flag the missing date and show how many orders lack one. Together we decide whether those orders belong in the rate. The report shows the number delivered on time and the total used in the calculation, so a change in coverage is visible.",
  },
  "data-processing": {
    input: "Share a masked extract from each file, the columns you need in the final export and a few examples of inconsistent records. Tell us when two similar names represent the same customer and when separate branches must stay distinct.",
    check: "We profile the incoming files for blanks, repeated identifiers, inconsistent dates and unexpected values. After applying the agreed rules, we reconcile the output with the original row counts. We keep uncertain matches in a review list so your team can decide which records belong together.",
    limit: "We estimate the work from the number of files, their formats, the matching rules and the volume of manual review. We can test the rules on a small batch first. We only merge or remove records under rules you have approved.",
    answer: "Yes. We keep the source identifiers and record which rule changed each field. Your team can trace a cleaned row back to the original and distinguish an automatic correction from a decision that needs review. We agree how long to retain the source references before starting.",
  },
  "data-engineering": {
    input: "Describe where the data comes from and where it needs to land. Include the source and target field names, unique identifiers, typical batch size and a small synthetic extract. A sample of a rejected row helps us plan how your team will correct it.",
    check: "We map each field, run a test import and compare record counts, keys and totals on both sides. We repeat the load to check for duplicates and test how a failed batch can be rolled back. Your team gets a record of which rows loaded and which need attention.",
    limit: "We quote a defined batch transfer by source count, transformation rules, volume and recovery requirements. A one-off stock migration and a recurring nightly import have different support needs. Production access, live APIs and large distributed systems require separate review.",
    answer: "Yes. We process the same sample twice and compare the results, including record counts and checksums. We document how to start a run, identify rejected records and confirm that a retry has not added duplicate stock or overwritten a valid entry.",
  },
  "automation-workflow-systems": {
    input: "Walk us through one task your team repeats. For a sales enquiry, show how it arrives, who qualifies it, where it gets recorded and when a follow-up is due. Use a synthetic example and point out any decision that needs a person’s approval.",
    check: "We map the trigger, rules and handoffs, then replay routine cases, duplicates and missing information. A lead can go to an assigned owner, an invoice mismatch to a reviewer, or a weekly report to a draft folder. If an AI step prepares a reply, your team can review it before sending.",
    limit: "The starting rate covers one simple workflow. We agree which systems it touches, how many records it handles and who can approve exceptions. Integrations, software fees, monitoring and ongoing support are quoted separately. We do not automate payment execution.",
    answer: "We keep the decision rules separate from the incoming data and give you examples to rerun. If your team changes a lead threshold or reminder interval, you can compare the previous and proposed outcomes before putting the new rule into use.",
  },
  "financial-data": {
    input: "Start with fictitious invoice and receipt rows using the same field names as your exports. Include the reference format, currencies, date range and the matching tolerances your finance team has approved. Show how you currently handle a partial payment or a shared reference.",
    check: "We compare invoice references and amounts within each currency, reconcile row counts and group exceptions by reason. A reviewer can trace a partial payment, a duplicate receipt or a missing reference back to the relevant input rows before deciding what to do.",
    limit: "File count, transaction volume and matching rules determine the quote. We prepare an exception report for your finance team, which retains all decisions. The scope excludes bookkeeping, payment execution, statutory audit and financial advice.",
    answer: "No. An invoice in one currency and a receipt in another remain separate and are flagged for review. We show the source amounts and currency codes so your finance team can apply its own approved treatment.",
  },
  "reporting-automation": {
    input: "Show us a blank or anonymised copy of the report your team prepares each week or month. List the source files, cut-off date, intended readers and sign-off steps. Tell us which totals must agree before anyone can circulate the report.",
    check: "We check that every required file covers the right period and reconcile the totals before generating the output. A stale extract stops the run and identifies the source to replace. We repeat the refresh with unchanged inputs and compare the results.",
    limit: "We quote by the number of source formats, measures, output layouts and refresh cycles. The initial scope covers file-based reporting and a documented refresh process. Scheduling and distribution need a separate agreement on your environment, recipients and approvals.",
    answer: "Yes. We provide a worked example and instructions for refreshing the report, reading the checks and correcting common input errors. Your team can rehearse the next reporting cycle and see what happens when a file is missing or a column changes.",
  },
  "software-testing": {
    input: "Tell us which customer journeys matter most, the browsers and devices your users rely on, and what each successful step should do. Provide an approved test environment and synthetic fixtures. For an enquiry form, include examples of complete and incomplete briefs.",
    check: "We follow the agreed journeys through both successful and unsuccessful outcomes. We record the browser, steps, expected result and what happened, then rerun the same checks after a fix. That gives your developers a reproducible example to work from.",
    limit: "We quote by the number of journeys, device combinations and retest rounds. A focused release check might cover opening a product, submitting a form and recovering from an error. Results apply only to the agreed functional paths and environments.",
    answer: "Yes, where the journey has a stable test setup. We supply a repeatable command and describe the fixtures your developers need for continuous integration. The handover identifies any remaining visual or editorial checks that still need a person.",
  },
  "supply-chain-analytics": {
    input: "Tell us which fulfilment question you need to answer, such as where deliveries miss a promised date. Describe your order identifiers, seller references, shipment dates, promised dates and actual receipts. Include the reporting period, time zone and a synthetic example of a split order.",
    check: "We count unique orders and check how shipments and payments connect to them. We separate late deliveries from orders with no confirmed receipt. That lets your team compare sellers or months while seeing where missing dates limit the comparison.",
    limit: "We scope the work by source count, seller coverage, reporting period and the breakdowns your team needs. We analyse the recorded fulfilment history. Demand forecasts, supplier recommendations and procurement decisions are outside this scope.",
    answer: "No. We group payments by order before joining the figures to delivery records. An order paid in two instalments still counts once in the delivery rate. We compare the resulting count with the source orders and flag any unmatched references.",
  },
};
