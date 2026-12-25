import { Reveal } from "./motion";
import RailHint from "./RailHint";

/**
 * What we do, numbered. Two columns of records rather than icon cards — the
 * point of each is the sentence, not a pictogram.
 */
export default function ServiceList({
  services,
}: {
  services: { id: number | string; area: string; detail: string }[];
}) {
  return (
    <>
    <ol
      className="rail rail-cards grid gap-x-16 md:grid-cols-2"
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      {services.map((s, i) => (
        <Reveal
          as="li"
          key={s.id}
          delay={(i % 2) * 0.1}
          className="group grid grid-cols-1 gap-y-3 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-4 md:border-t md:border-[var(--rule)] md:py-9"
        >
          <span
            className="sounding pt-1.5"
            style={{ color: "var(--accent-ink)", fontSize: "0.85rem" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="ui text-[1.4rem] font-semibold transition-colors duration-300 group-hover:text-[var(--accent-ink)] sm:text-[1.65rem]">{s.area}</h3>
            <p className="prose mt-3" style={{ maxWidth: "52ch", fontSize: "1.05rem" }}>
              {s.detail}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
    <RailHint />
    </>
  );
}
