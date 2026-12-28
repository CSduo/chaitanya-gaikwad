"use client";

import Link from "next/link";
import { useWebsiteSelection } from "@/components/site/ProjectContact";
import { webService, webGoals, websiteBrief, type WebGoal } from "@/lib/website-brief";

export function WebsiteQuote() {
  const {scope, setScope, goal, setGoal} = useWebsiteSelection();
  return (
    <div id="website-brief" data-service={webService} data-scope={scope} data-goal={goal}
      className="mt-5 max-w-lg scroll-mt-28 border-y border-rule py-4">
      <noscript>
        <style>{"#website-brief > :not(noscript) { display: none }"}</style>
        <a className="studio-link" href="#pricing">Compare new website and redesign prices</a>
      </noscript>
      <fieldset className="grid grid-cols-2 gap-2">
        <legend className="sr-only">Website project type</legend>
        {(["web-build", "web-redesign"] as const).map(id => (
          <label key={id} className="flex cursor-pointer items-center gap-2 rounded-sm border border-rule px-3 py-2 has-checked:border-ink has-checked:bg-neutral-50 focus-within:outline-2 focus-within:outline-offset-2">
            <input className="size-4 shrink-0 accent-black" type="radio" name="website-type"
              value={id} checked={scope === id} onChange={() => setScope(id)} />
            <span className="text-sm font-semibold">
              {id === "web-build" ? "New website" : "Redesign"}
              <span className="block text-xs font-normal text-ink-muted">From USD {websiteBrief(id, goal).amount}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <label className="mt-3 block text-sm font-medium" htmlFor="website-goal">What should the site do?</label>
      <select id="website-goal" className="mt-1 min-h-11 w-full rounded-sm border border-rule-strong bg-white px-2 text-base"
        value={goal} onChange={event => setGoal(event.target.value as WebGoal)}>
        {Object.entries(webGoals).map(([key, item]) => <option value={key} key={key}>{item.label}</option>)}
      </select>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted" aria-live="polite">{webGoals[goal].suggestion}</p>
      <WebsiteActions compact />
    </div>
  );
}

export function WebsiteActions({tier, compact = false}: {tier?: "web-build" | "web-redesign"; compact?: boolean}) {
  const {scope: selected, goal} = useWebsiteSelection();
  const scope = tier ?? selected;
  const brief = websiteBrief(scope, goal);
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1" data-service={webService} data-scope={scope} data-goal={goal}>
      {!compact && !tier && (
        <p className="w-full text-sm">
          {scope === "web-build" ? "New website" : "Redesign"} · From USD {brief.amount} · {webGoals[goal].label}{" "}
          <a href="#website-brief" className="underline">Edit brief</a>
        </p>
      )}
      <a href={brief.whatsapp("india")} target="_blank" rel="noopener noreferrer">WhatsApp India</a>
      <a href={brief.whatsapp("uk")} target="_blank" rel="noopener noreferrer" aria-label="International WhatsApp">International</a>
      <Link className="studio-link" href={brief.contact}>Get a written quote</Link>
    </div>
  );
}
