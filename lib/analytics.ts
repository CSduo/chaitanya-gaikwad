/**
 * Measurement configuration and the single event dispatcher.
 *
 * Two layers, both described in the privacy policy (/legal/privacy):
 *  1. Vercel Web Analytics + Speed Insights: cookieless, aggregated, always on.
 *  2. Google Analytics 4: only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set at
 *     build time, and gtag.js is only loaded after the visitor accepts
 *     analytics cookies in the consent banner (Consent Mode v2, all signals
 *     denied by default; acceptance grants analytics_storage only).
 */
import { track } from "@vercel/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: string, ...args: unknown[]) => void;
  }
}

const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

/** A GA4 measurement ID, or null when GA4 is not configured (or malformed). */
export const GA_MEASUREMENT_ID: string | null = /^G-[A-Z0-9]{4,20}$/.test(RAW_GA_ID) ? RAW_GA_ID : null;

export const CONSENT_STORAGE_KEY = "xiyato-analytics-consent";
export const CONSENT_CHANGE_EVENT = "xiyato:consent-change";
export const CONSENT_OPEN_EVENT = "xiyato:consent-open";

export type ConsentStatus = "granted" | "denied";

export type AnalyticsParams = Record<string, string | number | boolean | null | undefined>;

export function pageLocale(path: string) {
  return path.match(/^\/(ar|de|fr)\/services\//)?.[1] ?? "en-GB";
}

/** Store a channel, never the referring conversation, search or URL. */
export function referralChannel(ref: string, origin: string, source = "") {
  const ai = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)$/i;
  if (ai.test(source)) return "ai";
  if (!ref) return "direct";
  try {
    const url = new URL(ref);
    if (url.origin === origin) return "internal";
    if (ai.test(url.hostname)) return "ai";
    if (/(^|\.)(google\.(com|co\.[a-z]{2}|[a-z]{2})|bing\.com|duckduckgo\.com)$/i.test(url.hostname)) return "search";
  } catch { /* A non-URL referrer has no usable attribution. */ }
  return "external";
}

/**
 * Conversion events emitted by TrackingScripts. Mark inbound_whatsapp_click
 * and inbound_enquiry as key events in GA4.
 */
export type AnalyticsEventName =
  | "inbound_whatsapp_click"
  | "inbound_telephone_click"
  | "inbound_email_click"
  | "linkedin_click"
  | "external_portfolio_click"
  | "service_cta_click"
  | "project_form_start"
  | "project_form_error" | "project_form_success" | "talent_form_success" | "service_view" | "case_view" | "project_cta_click" | "whatsapp_click"
  | "inbound_enquiry";

/**
 * Sends one event to every configured destination.
 *  - Vercel: at most two short properties (custom-event property limits are
 *    small and plan-dependent; custom events need a Vercel Pro plan).
 *  - GA4: the full parameter set, only if gtag.js was loaded after consent.
 */
export function trackEvent(name: AnalyticsEventName, params: AnalyticsParams, vercel: AnalyticsParams = {}) {
  try {
    track(name, vercel);
  } catch {
    // Analytics must never break the page.
  }
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    try {
      const page=window.location?.pathname;
      window.gtag("event", name, page ? {page_path:page,locale:pageLocale(page),...params}:params);
    } catch { /* Analytics errors must not interrupt the user journey. */ }
  }
}

/** Removes query parameters other than utm_* before a URL is reported. */
export function redactUrl(url: string): string {
  try {
    const parsed = new URL(url);
    for (const key of new Set(parsed.searchParams.keys())) {
      const values = parsed.searchParams.getAll(key);
      if (values.length !== 1 || !/^utm_(source|medium|campaign|term|content)$/.test(key)
          || !/^[a-zA-Z0-9_.-]{1,80}$/.test(values[0]) || /\d{7}/.test(values[0])) parsed.searchParams.delete(key);
    }
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return "";
  }
}

export function projectSource() {
  try {
    const value = sessionStorage.getItem("xiyato_initial_referrer");
    if (value && ["direct","internal","external","search","ai"].includes(value)) return value;
  } catch { /* Storage may be disabled. */ }
  return referralChannel(document.referrer, location.origin);
}
