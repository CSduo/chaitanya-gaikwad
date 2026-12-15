"use client";
import { useState } from "react";
import { flows, runFlow } from "@/lib/automations";
export function FlowDemo({ slug }: { slug: string }) {
  const flow = flows.find((v) => v.slug === slug)!;
  const [selected, choose] = useState(0);
  return (
    <div className="sample-flow">
      <p className="label">Interactive demo · Sample data</p>
      <h2>{flow.question}</h2>
      <fieldset>
        <legend>{flow.field}</legend>
        {flow.samples.map((sample, i) => (
          <button
            key={sample}
            type="button"
            onClick={() => choose(i)}
            aria-pressed={i === selected}
          >
            {sample}
          </button>
        ))}
      </fieldset>
      <div role="status">
        <p className="label">Result</p>
        <strong>{runFlow(flow, selected)}</strong>
      </div>
      <p>{flow.limit}</p>
    </div>
  );
}
