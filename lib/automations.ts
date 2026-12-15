export const flows = [
  {
    slug: "lead-routing",
    title: "Route a new enquiry",
    meta: "Lead routing and enquiry triage demo",
    summary:
      "Separate a buyer’s request from a job application, then send ambiguous messages to a person for review.",
    label: "Intake",
    question: "Which inbox needs this message?",
    field: "Message",
    samples: [
      "Please quote a villa drawing package",
      "I am applying for a drafting job",
      "We need a drafter",
    ],
    steps: ["Read the request", "Check its intent", "Pick an inbox"],
    role: "AI can suggest the intent when the wording is unclear. A reviewer handles mixed requests.",
    limit: "Nothing is rejected or sent automatically.",
    colour: "#134539",
  },
  {
    slug: "lead-cleanup",
    title: "Find repeat enquiries",
    meta: "Duplicate enquiries in a sales inbox",
    summary:
      "Check a company’s contact against an existing enquiry before your team creates a second sales record.",
    label: "Lead quality",
    question: "Is this already in the list?",
    field: "Incoming address",
    samples: [" STUDIO@EXAMPLE.ORG ", "new@example.org", "unknown"],
    steps: ["Trim and normalise", "Compare addresses", "Flag the match"],
    role: "AI can flag similar company names for review. Exact address checks stay deterministic.",
    limit: "Sample register contains studio@example.org. No record is merged.",
    colour: "#3e4662",
  },
  {
    slug: "reply-drafts",
    title: "Draft a first reply",
    meta: "Sales reply drafting for project briefs",
    summary:
      "Turn a short project request into a reply that asks for one missing detail, ready for a person to check.",
    label: "Follow-up",
    question: "What should the first reply ask?",
    field: "Project brief",
    samples: ["Six views", "Six views by Friday", "A quote please"],
    steps: ["Read the brief", "Find the gap", "Prepare a draft"],
    role: "AI can draft a reply in the buyer’s language from an approved template. The account owner checks dates and tone.",
    limit: "The demo uses fixed English templates. Every draft needs approval.",
    colour: "#7a3f30",
  },
  {
    slug: "lead-reminders",
    title: "Plan the next follow-up",
    meta: "Follow-up queue for open sales enquiries",
    summary:
      "Compare a buyer’s agreed follow-up date with the review date. Keep closed and paused opportunities out of the queue.",
    label: "Sales diary",
    question: "What needs attention today?",
    field: "Opportunity",
    samples: ["Open · 10 May", "Paused · 10 May", "Open · 16 May"],
    steps: ["Read status", "Check agreed date", "Make a task"],
    role: "AI can summarise earlier correspondence for the account owner. Your CRM remains the source of dates and permissions.",
    limit:
      "The sample review date is 12 May. No reminder or promotional message is sent.",
    colour: "#675635",
  },
  {
    slug: "invoice-review",
    title: "Check an invoice",
    meta: "Invoice exception routing and total checks",
    summary:
      "Compare an invoice with a purchase order. Send a difference or a missing reference to the right reviewer.",
    label: "Operations",
    question: "Does the invoice need a second look?",
    field: "Invoice",
    samples: ["PO-08 · USD 1,250", "PO-08 · USD 1,205", "No order number"],
    steps: ["Read reference", "Compare total", "Flag exceptions"],
    role: "AI can extract a proposed order number from a document. A person checks uncertain fields before matching.",
    limit: "PO-08 totals USD 1,250. This example never approves a payment.",
    colour: "#23475c",
  },
  {
    slug: "report-refresh",
    title: "Check a weekly report",
    meta: "Weekly report refresh and data quality demo",
    summary:
      "Check for missing or duplicated source days before a weekly report reaches the team. Inspect three sample runs.",
    label: "Reporting",
    question: "Is the week ready to report?",
    field: "Source days",
    samples: ["Mon Tue Wed Thu Fri", "Mon Tue Thu Fri", "Mon Tue Tue Thu Fri"],
    steps: ["Read five days", "Check coverage", "Release or hold"],
    role: "AI can draft a short explanation of validated figures. The release rule checks the actual source dates first.",
    limit:
      "This sample covers a five-day week. The calendar and holiday rules depend on the business.",
    colour: "#50374a",
  },
] as const;
export type Flow = (typeof flows)[number];
export const flowPath = (slug: string) => "/work/automation/" + slug;
export function runFlow(flow: Flow, n: number) {
  const text = flow.samples[n];
  switch (flow.slug) {
    case "lead-routing":
      return /applying|job/i.test(text)
        ? "Careers inbox"
        : /quote/i.test(text)
          ? "Project enquiries"
          : "Review the request";
    case "lead-cleanup": {
      const v = text.trim().toLowerCase();
      return !v.includes("@")
        ? "Check the address"
        : v === "studio@example.org"
          ? "Existing enquiry"
          : "New contact for review";
    }
    case "reply-drafts":
      return !/views/i.test(text)
        ? "Which rooms and how many views do you need?"
        : !text.includes("by")
          ? "When do you need the six views?"
          : "Could you share a floor plan for the six views?";
    case "lead-reminders":
      return !text.startsWith("Open")
        ? "Leave paused"
        : parseInt(text.split(" · ")[1], 10) <= 12
          ? "Review the agreed follow-up"
          : "Scheduled for later";
    case "invoice-review": {
      if (!text.startsWith("PO-08")) return "Check the order number";
      const diff = 1250 - Number(text.split("USD ")[1].replace(",", ""));
      return diff
        ? "Review USD " + diff + " difference"
        : "Order total matches";
    }
    case "report-refresh": {
      const days = text.split(" ");
      const missing = ["Mon", "Tue", "Wed", "Thu", "Fri"].filter(
        (x) => !days.includes(x),
      );
      return missing.length
        ? "Hold · " +
            missing.join(", ") +
            " missing" +
            (new Set(days).size !== days.length ? " and a repeated day" : "")
        : "Ready for review";
    }
  }
}
