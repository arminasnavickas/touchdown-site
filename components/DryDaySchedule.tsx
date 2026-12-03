import ScheduleCard from "./ScheduleCard";
import Reveal from "./Reveal";
import type { ScheduleCard as ScheduleCardData } from "@/lib/content";

export default function DryDaySchedule({
  cards,
  heading,
  subcopy,
}: {
  cards: ScheduleCardData[];
  heading: string;
  subcopy: string;
}) {
  return (
    <section id="dry-schedule" className="relative flex flex-col items-center gap-7 px-6 pb-10 pt-8 md:gap-9 md:px-16 md:pb-14 md:pt-10 scroll-mt-28">
      <Reveal>
        <div className="relative z-10 flex max-w-2xl flex-col items-center gap-3 text-center">
          <h2 className="font-switzer text-2xl font-light tracking-tight text-white md:text-4xl">
            {heading}
          </h2>
          <p className="font-switzer text-body font-light leading-relaxed text-white/70">
            {subcopy}
          </p>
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
