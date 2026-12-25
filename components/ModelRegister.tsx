import Link from "next/link";
import type { Entry, Model } from "@/lib/content";
import { getT } from "@/lib/i18n";

/**
 * The library entry leads, then the models themselves. Eleven rows of
 * model / task / size is genuinely tabular content, so it is set as a
 * table rather than chopped into cards.
 */
export default async function ModelRegister({
  entry,
  models,
  base = "/work",
}: {
  entry: Entry;
  models: Model[];
  base?: string;
}) {
  const { t } = await getT();
  return (
    <div>
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div>
          <h3 className="ui font-semibold" style={{ fontSize: "var(--text-entry)", letterSpacing: "-0.03em" }}>
            <Link href={`${base}/${entry.slug}`} className="trace">
              {entry.name}
            </Link>
          </h3>
          <p className="prose mt-4" style={{ maxWidth: "50ch", color: "var(--fg)" }}>
            {entry.line}
          </p>
          <p className="sounding mt-5">{entry.stack.join("   ·   ")}</p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start lg:grid-cols-1 lg:gap-y-4">
          {entry.facts?.map((fact) => (
            <div key={fact.term} style={{ borderTop: "1px solid var(--rule)", paddingTop: "0.7rem" }}>
              <dt className="sounding">{fact.term}</dt>
              <dd className="ui mt-1 text-[0.95rem]" style={{ margin: 0, color: "var(--fg)" }}>
                {fact.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-14 overflow-x-auto">
        <table
          className="w-full border-collapse text-left md:min-w-[40rem]"
        >
          <caption className="sounding pb-4 text-left">
            {t.models.note}
          </caption>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--fg)" }}>
              <th scope="col" className="sounding py-2.5 pr-6 font-medium">{t.models.model}</th>
              <th scope="col" className="sounding hidden py-2.5 pr-6 font-medium sm:table-cell">{t.models.does}</th>
              <th scope="col" className="sounding hidden py-2.5 pr-6 font-medium md:table-cell">{t.models.weights}</th>
              <th scope="col" className="sounding hidden py-2.5 pr-6 font-medium md:table-cell">{t.models.kind}</th>
              <th scope="col" className="sounding py-2.5 text-right font-medium">{t.models.size}</th>
            </tr>
          </thead>
          <tbody>
            {models.map((m) => (
              <tr
                key={m.slug}
                className="model-row transition-colors duration-200"
                style={{ borderBottom: "1px solid var(--rule)" }}
              >
                <th
                  scope="row"
                  className="ui py-3 pr-4 align-top text-[0.95rem] font-semibold sm:py-3.5 md:pr-6 md:text-[1rem]"
                  style={{ color: "var(--fg)" }}
                >
                  {m.title}
                </th>
                <td className="hidden py-3.5 pr-4 align-top text-[0.9rem] sm:table-cell md:pr-6 md:text-[0.95rem]" style={{ color: "var(--fg-soft)" }}>
                  {m.tagline}
                </td>
                <td className="sounding hidden py-3.5 pr-6 align-top md:table-cell">{m.model}</td>
                <td className="sounding hidden py-3.5 pr-6 align-top md:table-cell">{t.models.category[m.category] ?? m.category}</td>
                <td
                  className="sounding py-3 text-right align-top sm:py-3.5"
                  style={{ color: "var(--fg)" }}
                >
                  {m.params}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
