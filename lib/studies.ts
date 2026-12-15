import orders from "@/data/proof/order-flow.json";
import stock from "@/data/proof/stock-migration.json";
import report from "@/data/proof/monthly-report.json";
import retail from "@/data/proof/retail-quality.json";
import steel from "@/data/proof/steel-faults.json";
import match from "@/data/proof/invoice-matching.json";
import qa from "@/data/proof/form-regression.json";

type Study = {
  slug: string;
  title: string;
  type: string;
  industry: string;
  question: string;
  result: typeof orders;
  method: string;
  limit: string;
  source: string;
  url?: string;
  status: "published" | "draft";
  verified: boolean;
};
const entries: Study[] = [
  {
    slug: "retail-quality",
    title: "A second look at repeat sales",
    type: "Independent data study",
    industry: "Retail · UK",
    result: retail,
    question: "Which lines can enter the sales table without a manual decision?",
    method:
      "Read both Excel sheets with Python. Hash all eight fields, keep source sheet and row, flag identical repeats first, then classify cancellations, other returns, missing customer IDs and price or quantity issues. Recalculate signed values independently in SQLite.",
    limit:
      "An identical row can represent a real second sale. All repeat candidates remain in the totals pending review. The displayed value is rounded to pennies.",
    source: "Daqing Chen · Online Retail II (2012) · UCI, CC BY 4.0. Grouping and calculations by XIYÀTO.",
    url: "https://archive.ics.uci.edu/dataset/502/online+retail+ii",
    status: "published",
    verified: true,
  },
  {
    slug: "order-flow",
    title: "One order, multiple payments",
    type: "Synthetic demonstration",
    industry: "Ecommerce",
    result: orders,
    question: "How many deliveries met the promised date when some orders had split payments?",
    method:
      "Aggregate items and payments separately by order in SQLite. Join once per order and compare the sums with Python. Count delivery on or before the promised date as on time when both dates exist.",
    limit:
      "The rate is 8,710 of 11,183 eligible orders. The generated order mix illustrates the method and cannot benchmark a real seller.",
    source: "XIYÀTO synthetic retail fixture · seed 762 · six periods",
    status: "published",
    verified: true,
  },
  {
    slug: "stock-migration",
    title: "Moving warehouse stock into SQL",
    type: "Independent data study",
    industry: "Distribution",
    result: stock,
    question: "Can inventory be imported twice without changing the quantity or losing its location?",
    method:
      "Map product, location and inventory fields from three tab-separated files. Load SQLite under foreign-key constraints. Compare SHA-256 digests of sorted field values before and after each load.",
    limit:
      "The chart shows the five largest locations. This is a staged subset of the sample database. No live warehouse was changed.",
    source: "Microsoft AdventureWorks OLTP · MIT-licensed SQL samples · independent analysis",
    url: "https://github.com/microsoft/sql-server-samples/tree/master/samples/databases/adventure-works/oltp-install-script",
    status: "published",
    verified: true,
  },
  {
    slug: "invoice-matching",
    title: "Which invoices need review?",
    type: "Synthetic demonstration",
    industry: "Finance operations",
    result: match,
    question: "Can exact matches leave the review queue without hiding a payment exception?",
    method:
      "Generate invoices and receipts with decimal amounts in Python. Compare identifiers, currency and amounts. Check each decision against an expected result, then reverse the input order and rerun.",
    limit:
      "One currency per invoice, zero tolerance and one expected payment. Split payments and exchange rates require agreed rules.",
    source: "XIYÀTO synthetic transaction fixture · seed 742",
    status: "published",
    verified: true,
  },
  {
    slug: "monthly-report",
    title: "A report that stops on stale data",
    type: "Synthetic demonstration",
    industry: "Ecommerce",
    result: report,
    question: "Would a missing monthly export leave last month’s figures on the screen?",
    method:
      "Read the order fixture in SQL, sum receipts in cents by month, compare the total with Python and check the latest period against the requested period. Export the result to CSV.",
    limit: "Uses six synthetic periods from the order study. Scheduling and distribution were outside this test.",
    source: "XIYÀTO synthetic retail fixture · seed 762 · monthly summary",
    status: "published",
    verified: true,
  },
  {
    slug: "steel-faults",
    title: "Checking a steel fault register",
    type: "Independent data study",
    industry: "Manufacturing",
    result: steel,
    question: "Can seven flags describe one fault per record?",
    method:
      "Read the numeric source in Python. Validate all 34 columns and require exactly one active class per row. Reconcile group counts with the file length.",
    limit:
      "The file covers recorded faults only. It contains no denominator for all production and cannot establish a plant failure rate.",
    source: "Steel Plates Faults · UCI, CC BY 4.0. Label counts by XIYÀTO.",
    url: "https://archive.ics.uci.edu/dataset/198/steel+plates+faults",
    status: "published",
    verified: true,
  },
  {
    slug: "form-regression",
    title: "Testing a project enquiry",
    type: "Studio test",
    industry: "Software",
    result: qa,
    question: "Can a visitor select CAD, correct a missing field and see a response on mobile and desktop?",
    method:
      "Run Playwright against a local XIYÀTO build. Check invalid JSON, required fields and the spam control on the API. Test keyboard order, layout, validation and a simulated acceptance at 390 and 1,440 pixels.",
    limit:
      "The test covers Chrome on a local preview. A simulated provider response cannot verify inbox delivery.",
    source: "XIYÀTO application · local regression suite · Python and Playwright",
    status: "published",
    verified: true,
  },
];
export const canPublishStudy = (s: Study) =>
  s.status === "published" &&
  s.verified &&
  s.result.metric > 0 &&
  s.result.groups.length > 0 &&
  s.source.length > 0;
export const studies = entries.filter(canPublishStudy);
export const findStudy = (slug: string) => studies.find((s) => s.slug === slug);
export const studyUrl = (slug: string) => "/work/data-technology/" + slug;
