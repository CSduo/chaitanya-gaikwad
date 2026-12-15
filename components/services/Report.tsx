import { findStudy, studies, studyUrl } from "@/lib/studies";
import Link from "next/link";

export function Report({ slug }: { slug: string }) {
  const study = findStudy(slug);
  if (!study) return null;
  const { metric, unit, source, groups } = study.result;
  const peak = Math.max(...groups.map((row) => Number(row[1])));
  return (
    <figure className="report">
      <figcaption>
        <span>{study.type}</span>
        <span>XIYÀTO / {String(studies.indexOf(study) + 1).padStart(2, "0")}</span>
      </figcaption>
      <div className="report-count">
        {metric.toLocaleString("en-GB")} <span>{unit}</span>
      </div>
      <table aria-label={source}>
        <tbody>
          {groups.map(([name, value]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>
                <span className="bar" aria-hidden="true">
                  <i style={{ width: (Number(value) / peak) * 100 + "%" }} />
                </span>
              </td>
              <td>
                {Number(value).toLocaleString("en-GB", {
                  minimumFractionDigits: slug === "monthly-report" ? 2 : 0,
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{source}</p>
    </figure>
  );
}
export function StudyLink({ slug }: { slug: string }) {
  const study = findStudy(slug);
  if (!study) return null;
  return (
    <Link href={studyUrl(slug)} className="group block min-w-0">
      <Report slug={slug} />
      <p className="label mt-5">{study.industry}</p>
      <h3 className="display mt-2 text-3xl group-hover:text-accent">{study.title}</h3>
      <p className="mt-2 text-sm text-ink-muted">{study.question}</p>
    </Link>
  );
}
