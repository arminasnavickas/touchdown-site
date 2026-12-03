import Blob from "./Blob";
import ScheduleCard from "./ScheduleCard";
import Reveal from "./Reveal";
import type { ScheduleCard as ScheduleCardData } from "@/lib/content";

export default function WaterDaySchedule({
  cards,
  heading,
  subcopy,
}: {
  cards: ScheduleCardData[];
  heading: string;
  subcopy: string;
}) {
  const subcopyLines = subcopy.split("\n").filter(Boolean);
  return (
    // Glow removed at one point (part of the page-wide cut to
    // strategic-only cyan glow), then partially brought back (see Blob
    // below) - and the gap/padding brought down from the old
    // gap-[100px]/py-20 - this is a compact, scannable schedule, not a
    // showcase section, so it shouldn't carry the same amount of empty
    // space as one.
    <section id="water-schedule" className="relative flex flex-col items-center gap-10 px-6 py-[40px] md:gap-12 md:px-16 md:py-16 scroll-mt-28">
      {/* Mid-depth attenuated light ray filtering through deeper water */}
      <Blob
        variant="ray"
        depth="mid"
        className="top-[-160px] right-[4%] h-[500px] w-[320px] md:h-[640px] md:w-[460px]"
      />
      <Reveal>
        <div className="relative z-10 flex max-w-2xl flex-col items-center gap-4 text-center">
          <h2 className="font-switzer text-4xl font-extralight tracking-tight text-white md:text-6xl">
            {heading}
          </h2>
          <div className="flex flex-col gap-2 font-switzer text-body font-light leading-relaxed text-white/70">
            {subcopyLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      </Reveal>
      <div className="relative z-10 grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:gap-x-12">
        {cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 100}>
            <ScheduleCard {...card} index={i} images={cards.map((c) => c.image)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
