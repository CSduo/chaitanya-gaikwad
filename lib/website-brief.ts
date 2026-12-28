import { getServicePricing } from "./pricing";
import { WHATSAPP } from "./site";

export const webService = "website-design-development";
export const webGoals = {
  "service-enquiries": {
    label: "Get calls and WhatsApp enquiries",
    request: "Customers should be able to find our services and contact us by phone or WhatsApp.",
    suggestion: "Start with your services, the area you cover and a contact button beside each service.",
  },
  "catalogue-quotes": {
    label: "Collect product quote requests",
    request: "Buyers should be able to request a quote from our product catalogue.",
    suggestion: "Show a sample product with sizes and finishes. Carry its product code into the quote request.",
  },
  "appointment-requests": {
    label: "Take appointment requests",
    request: "Customers should be able to request an appointment for a specific service.",
    suggestion: "Show service options, opening hours and a preferred date. Live calendar integration is quoted separately.",
  },
  "portfolio-enquiries": {
    label: "Show work and get project briefs",
    request: "We want visitors to pick a portfolio example and request a similar project.",
    suggestion: "Choose three projects. Put a brief description and an enquiry link beside each one.",
  },
} as const;

export type WebGoal = keyof typeof webGoals;
export type WebScope = "web-build" | "web-redesign";

export function websiteBrief(scope: WebScope, goal: WebGoal) {
  const price = getServicePricing(webService).find(p => p.id === scope);
  if (!price) throw new Error("Missing published website price");
  const redesign = scope === "web-redesign";
  const request = redesign ? "a redesign of our existing website" : "a new business website";
  const message = [
    "Hello XIYÀTO, please quote for " + request + ".",
    webGoals[goal].request,
    "I saw your starting price of USD " + price.amount + ". What would the work include and when could it be ready?",
  ].join("\n");
  const contact = new URLSearchParams({ service: webService, type: scope, project: goal });
  return {
    amount: price.amount,
    contact: "/contact?" + contact.toString(),
    whatsapp: (line: keyof typeof WHATSAPP) => WHATSAPP[line].plain + "?text=" + encodeURIComponent(message),
  };
}
