import type { ScheduleDay } from "@/lib/content";

// Day type is inferred from the label text rather than added as a new CMS
// field, so this works with the existing Sanity content as-is. Deliberately
// NOT three different colours (per design feedback: small tonal/label
// differences are enough to scan by, more colour reads as decoration) -
// water gets the brand's aquatic accent, dry stays neutral white, rest
// drops to a quiet muted tone so it visually recedes rather than competing
// for attention on the one day there's nothing scheduled.
function dayTypeInfo(label: string) {
  const normalized = label.toLowerCase();
  if (normalized.includes("water")) {
    return { word: "WATER", accentClass: "text-aquatic" };
  }
  if (normalized.includes("dry")) {
    return { word: "DRY", accentClass: "text-white/85" };
  }
  return { word: "REST", accentClass: "text-white/40" };
}

function splitTimeRange(range: string): [string, string | null] {
  const parts = range.split(/\s*[-–]\s*/).filter(Boolean);
  if (parts.length >= 2) return [parts[0].trim(), parts[1].trim()];
  return [range.trim(), null];
}

function TimeRangeText({ range }: { range: string }) {
  const [start, end] = splitTimeRange(range);
  if (!end) return <>{start}</>;
  return (
    <>
      <span>{start}</span>
      <span aria-hidden className="mx-1 opacity-45">
        –
      </span>
      <span>{end}</span>
    </>
  );
}

export default function TrainingRhythm({
  days,
  heading,
}: {
  days: ScheduleDay[];
  heading: string;
}) {
  return (
    // Padding/gap tightened - this section, plus the Water/Dry day
    // schedules right after it, are meant to read as a compact, scannable
    // programme rather than another spacious showcase section, so it no
    // longer matches the site's flat py-20 default. Glow was removed at one
    // point, then brought back (see Blob below) - this section is mostly
    // dense text (the schedule rows), so it's kept dim rather than at full
    // strength; a strong glow behind it would fight legibility in a way it
    // doesn't in the more photo-led sections.
    // py-14 md:py-16 (was py-16/20) - part of the site's 3-tier padding
    // system: compact (py-14 md:py-16 - this section, Water/Dry Day,
    // What You Get, Our Friends), standard (py-20 - About Us, The Facility,
    // Team, Reviews, FAQ), showcase (py-24 md:py-28 - How It Works; Pricing
    // stays its own deliberately larger, asymmetric case, explained at its
    // own section). This section was sitting between compact and standard
    // even though the comment above already called it out as belonging in
    // the same "compact, scannable programme" tier as Water/Dry Day -
    // moved down to match.
    <section
      id="schedule"
      className="relative flex flex-col items-center gap-7 px-6 pb-8 pt-10 md:gap-9 md:px-16 md:pb-10 md:pt-16 scroll-mt-28"
    >
      <div>
        <div className="relative z-10 flex flex-col items-center gap-3 text-center">
          {/* "The training system · Part 01" kicker removed - this section
              no longer frames itself as part of a numbered system. */}
          <h2 className="text-center font-switzer text-2xl font-light tracking-tight text-white md:text-4xl">
            {heading}
          </h2>
        </div>
      </div>

      {/* Pattern strip removed - it repeated the exact same WATER/DRY/REST
          value for every day a second time, one paragraph above the row
          list below that already leads with that same word per row (see
          the row markup: {info.word} is the largest, most prominent text
          in each row). Two representations of identical information
          stacked directly on top of each other read as unfinished, not
          thorough - the row list alone already gives the at-a-glance
          rhythm this was meant to add. */}

      {/* Rows, not cards - a bordered list reads as a deliberate weekly
          programme (closer to a table/schedule) rather than seven
          isolated tiles that each have to be read on their own. Day name
          is now the small eyebrow line; the training type is the largest,
          most prominent text in the row (per design feedback: the type is
          the actionable information, the day name is just an index into
          the week). */}
      <div className="relative z-10 w-full max-w-3xl divide-y divide-white/10">
        {days.map(({ day, label, time }, i) => {
          const info = dayTypeInfo(label);
          return (
            <div key={day}>
              {/* data-fab-avoid: the floating Book In/back-to-top stack can
                  end up sitting over whichever row is scrolled into that
                  position - same issue hit on How It Works and the old
                  card grid here. */}
              <div
                data-fab-avoid
                className="flex flex-row items-center justify-between gap-4 px-4 py-4 transition-colors duration-300 [@media(hover:hover)]:hover:bg-white/[0.03] sm:grid sm:grid-cols-[150px_110px_1fr] sm:items-center sm:gap-6 sm:px-6 sm:py-5"
              >
                <div className="flex flex-col gap-1 sm:contents">
                  <span className="font-switzer text-body font-medium tracking-tight text-white md:text-subhead">
                    {day}
                  </span>
                  <span
                    className={`font-switzer text-micro font-medium uppercase tracking-[0.14em] ${info.accentClass}`}
                  >
                    {info.word}
                  </span>
                </div>

                <div className="flex items-center sm:justify-end">
                  {time ? (
                    (() => {
                      const sessions = time.split(" & ").map((s) => s.trim()).filter(Boolean);
                      const [primary, ...secondary] = sessions;
                      return (
                        <div className="flex flex-col items-end gap-0.5 sm:flex-row sm:items-baseline sm:gap-5">
                          {primary && (
                            <span className="inline-flex items-center whitespace-nowrap font-switzer text-body font-medium tracking-wide tabular-nums text-white md:text-subhead">
                              <TimeRangeText range={primary} />
                            </span>
                          )}
                          {secondary.map((session) => (
                            <span
                              key={session}
                              className="inline-flex items-center whitespace-nowrap font-switzer text-meta font-light tracking-wide tabular-nums text-white/60 md:text-ui"
                            >
                              <TimeRangeText range={session} />
                            </span>
                          ))}
                        </div>
                      );
                    })()
                  ) : (
                    <span className="font-switzer text-meta text-white/40 md:text-body">
                      Rest &amp; recovery
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
