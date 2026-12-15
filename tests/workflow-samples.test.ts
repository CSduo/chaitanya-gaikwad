import test from "node:test";
import assert from "node:assert/strict";
import { flows, runFlow, flowPath } from "../lib/automations";
import sitemap from "../app/sitemap";
const patterns = [
  [/Project enquiries/, /Careers/, /Review/],
  [/Existing/, /New contact/, /Check/],
  [/When/, /floor plan/, /Which rooms/],
  [/Review/, /paused/, /later/],
  [/matches/, /45 difference/, /number/],
  [/Ready/, /Wed missing$/, /Wed missing and a repeated day/],
];
flows.forEach((flow, i) =>
  test("Example and exceptions for " + flow.slug, () => {
    assert(sitemap().some((row) => row.url.endsWith(flowPath(flow.slug))));
    for (const [n, pattern] of patterns[i].entries())
      assert.match(runFlow(flow, n), pattern);
  }),
);
