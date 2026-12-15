import Link from "next/link";
import { Rail } from "./Rail";
import { flows, flowPath, type Flow } from "@/lib/automations";
export function FlowArt({ flow }: { flow: Flow }) {
  const i = flows.indexOf(flow);
  return (
    <div className="flow-print" style={{ backgroundColor: flow.colour }}>
      <svg
        role="img"
        aria-label={flow.steps.join(", ")}
        viewBox="0 0 600 360"
        fill="none"
      >
        <g fill="white" fontFamily="Arial, sans-serif">
          <text x="32" y="45" fontSize="18" letterSpacing="3">
            {flow.label.toUpperCase()}
          </text>
          <text x="562" y="45" textAnchor="end" fontSize="17">
            0{i + 1} / 06
          </text>
        </g>
        <g stroke="white" strokeWidth="1.5" opacity=".65">
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              d={
                "M 70 " +
                (124 + j * 56) +
                " C 190 " +
                (124 + j * 56) +
                " 187 180 276 180 S 390 " +
                (119 + j * 61) +
                " 470 " +
                (119 + j * 61)
              }
            />
          ))}
        </g>
        <g fill="#fffcf1">
          {[0, 1, 2].map((j) => (
            <circle
              key={j}
              cx="70"
              cy={124 + j * 56}
              r={j === i % 3 ? 14 : 8}
            />
          ))}
          <rect x="240" y="133" width="100" height="94" rx="18" />
          {[0, 1, 2].map((j) => (
            <rect
              key={j}
              x="457"
              y={100 + j * 61}
              width="94"
              height="38"
              rx="19"
              opacity={j === (i + 1) % 3 ? 1 : 0.38}
            />
          ))}
        </g>
        <g stroke={flow.colour} strokeWidth="6" strokeLinecap="round">
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              d={"M268 " + (166 + j * 14) + " h" + (j === i % 3 ? 19 : 41)}
            />
          ))}
        </g>
        <text
          x="32"
          y="321"
          fontFamily="Georgia,serif"
          fontSize="30"
          fill="white"
        >
          {flow.steps[2]}
        </text>
      </svg>
    </div>
  );
}
export function AutomationShelf() {
  return (
    <Rail title="Automation demos" className="workflow-rail">
      {flows.map((flow) => (
        <Link key={flow.slug} href={flowPath(flow.slug)}>
          <FlowArt flow={flow} />
          <h3 className="display mt-4 text-3xl">{flow.title}</h3>
          <span className="studio-link">Try the demo</span>
        </Link>
      ))}
    </Rail>
  );
}
