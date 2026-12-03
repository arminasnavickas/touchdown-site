"use client";

import { useState } from "react";
import Blob from "./Blob";
import FadeImage from "./FadeImage";
import type { TeamMember } from "@/lib/content";
import Reveal from "./Reveal";
import ArticleModal from "./ArticleModal";
import { InstagramIcon, GlobeIcon } from "./SocialIcons";
import { CARD_ACTION_CLASSES } from "@/lib/buttonStyles";

// Per-member vertical crop offset for the hero photo (CSS object-position
// Y%). Most source photos read fine cropped from the very top (0%, the
// default below); a few have extra blank studio backdrop above the
// subject's head, so only those get nudged down here instead of shifting
// the shared default and risking clipping into everyone else's hair.
// Currently empty - Maksim's photo used to need an 18% nudge here to skip
// blank studio backdrop above his head, but that was because the source
// file was a tall 2:3 portrait while every other team photo is a square
// (~1:1). That mismatch was also why his lightbox popup had a visibly
// different shape from everyone else's. Fixed at the source instead: the
// file itself is now cropped to match the rest of the team's square ratio,
// so this map goes back to needing per-member overrides only if a future
// photo genuinely needs one.
//
// Team photos can now also carry a crop/focal point set in Sanity Studio
// (member.imagePosition, from the photo field's hotspot) - that's used as
// the default whenever a member has no entry here, so this map is only for
// the rare case where the code-level override still needs to win.
// Card title overrides, for when the CMS entry has no role set.
const ROLE_OVERRIDE_BY_NAME: Record<string, string> = {
  Omar: "Manager",
  "Maksim Kalnibolotskii": "Instructor",
  Francesco: "Physiotherapist and osteopath",
  Denis: "Instructor",
  Ilia: "Freediving and yoga instructor",
};

// Card and popup show first names only for these members.
const DISPLAY_NAME_BY_NAME: Record<string, string> = {
  "Maksim Kalnibolotskii": "Maksim",
};

// Percentage vertical focal positions for 2:3 fallback portraits inside the
// 1:1 card frame so every team member's headroom and eye-line match across
// rows without shifting the <img> via CSS translate (no gap/seam) and with
// zero effect on pre-cropped 1:1 Sanity images.
const CARD_POSITION_BY_NAME: Record<string, string> = {
  Gus: "50% 21%",
  Omar: "50% 25%",
  Denis: "50% 16%",
  Francesco: "50% 20%",
  Piko: "50% 15%",
  Francesca: "50% 20%",
};

// Per-member focal position for the PROFILE PANEL's hero image (separate
// from the card crop above - the modal frame is a completely different
// aspect ratio/height, so a member who needs no override on the card can
// still need one here, and vice versa). Defaults to "center top" for every
// member, which keeps the full head in frame at the new taller hero height;
// override individual entries only if a specific photo's subject sits low
// enough in the source frame that top-anchoring cuts their shoulders off
// awkwardly instead. Same Sanity hotspot fallback as the card map above -
// member.imagePosition is used whenever a member has no entry here.
const MODAL_IMAGE_POSITION_BY_NAME: Record<string, string> = {};

function formatRole(raw: string): string {
  const parts = raw
    .split(/\s*·\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) return raw;
  if (parts.length === 2) return `${parts[0]} & ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")} & ${parts[parts.length - 1]}`;
}

function TeamCard({
  member,
  index,
  onOpen,
}: {
  member: TeamMember;
  index: number;
  onOpen: (index: number) => void;
}) {
  // Role line + short description. When a member has no role of their own,
  // the bio's first sentence ("Founder of TOUCHDOWN.") becomes the role
  // label and the rest of the bio is the description, so the card always
  // reads name, role, one short line instead of a bio cut off mid list.
  const bioText = (member.bio ?? "").trim();
  const firstSentenceEnd = bioText.search(/[.!?](\s|$)/);
  const hasSentences = firstSentenceEnd > 0 && firstSentenceEnd < bioText.length - 1;
  const roleOverride = ROLE_OVERRIDE_BY_NAME[member.name];
  const rawRoleLine = roleOverride || member.role?.trim() || (hasSentences ? bioText.slice(0, firstSentenceEnd) : "");
  const roleLine = rawRoleLine ? formatRole(rawRoleLine) : "";
  const description = roleOverride || member.role?.trim()
    ? bioText
    : hasSentences
      ? bioText.slice(firstSentenceEnd + 1).trim()
      : bioText;
  return (
    // Un-boxed - the old dark-ocean-blue rounded card with its own shadow
    // and hover-lift made a grid of eight read as a dense wall of tiles.
    // The portrait now sits straight on the section's own navy background
    // (no card chrome at all beyond the photo's own rounded corners), taller
    // and genuinely portrait-shaped (was a short 6/3.6 landscape crop) so
    // the person, not the card, is what the eye lands on.
    // data-fab-avoid moved up to cover the whole card (was only on the text
    // block below) - the floating Book/back-to-top stack was still landing
    // on the photo itself, since only the text portion opted out of the
    // overlap check.
    <div data-fab-avoid className="group flex h-full w-full flex-col gap-3.5">
      <button
        type="button"
        onClick={() => onOpen(index)}
        className="relative aspect-square w-full shrink-0 cursor-pointer isolate overflow-hidden rounded-surface bg-[#f2f2f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
        aria-label={`Meet ${member.name}`}
      >
        <FadeImage
          src={member.image}
          alt={member.name}
          sizes="(max-width: 1023px) 45vw, 23vw"
          wrapperClassName="h-full w-full rounded-surface"
          // Several source photos (Gus, Omar, Denis) carry a thin dark strip
          // baked into their right edge. Rendering the image 8px wider than
          // its frame lets the frame's overflow-hidden clip that strip off.
          className="h-full w-[calc(100%+8px)] max-w-none object-cover brightness-[0.95] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          style={{
            objectPosition:
              CARD_POSITION_BY_NAME[member.name] ??
              (member.imagePosition && member.imagePosition !== "50% 50%"
                ? member.imagePosition
                : "50% 0%"),
          }}
        />
      </button>

      <div className="flex flex-1 flex-col gap-2.5 sm:gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <p className="font-switzer text-subhead font-medium tracking-tight text-white sm:text-2xl md:text-3xl">
              {DISPLAY_NAME_BY_NAME[member.name] ?? member.name}
            </p>
            {(member.instagram || member.website) && (
              <div className="flex shrink-0 items-center gap-2 text-white/50 sm:gap-2.5">
                {member.instagram && (
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Instagram`}
                    className="transition hover:text-cta [&_svg]:size-4 sm:[&_svg]:size-[18px]"
                  >
                    <InstagramIcon />
                  </a>
                )}
                {member.website && (
                  <a
                    href={member.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} website`}
                    className="transition hover:text-cta [&_svg]:size-4 sm:[&_svg]:size-[18px]"
                  >
                    <GlobeIcon />
                  </a>
                )}
              </div>
            )}
          </div>
          {roleLine && (
            <p className="font-switzer text-micro font-medium leading-snug text-cta sm:text-meta">
              {roleLine}
            </p>
          )}
        </div>
        <p className="line-clamp-3 font-switzer text-meta font-light leading-relaxed text-white/70 sm:text-body">
          {description}
        </p>
        <div className="mt-auto flex justify-end pt-1.5 sm:pt-2">
          <button
            type="button"
            onClick={() => onOpen(index)}
            className={CARD_ACTION_CLASSES}
          >
            <span>Meet {member.name.split(" ")[0]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MeetOurTeam({
  members,
  kicker,
}: {
  members: TeamMember[];
  kicker: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    // Glow removed at one point, then brought back (see Blob below) - the
    // team's own photography still carries most of this section, so this
    // one stays at the top edge rather than sitting behind the photo grid
    // itself. Gap trimmed from the old flat gap-[100px] to something more
    // intentional.
    <section
      id="team"
      className="relative flex flex-col items-center gap-10 px-6 py-12 md:gap-12 md:px-16 md:py-20 scroll-mt-28"
    >
      {/* Top-center, bled upward into Pricing above (same
          later-section-paints-on-top logic as the other seam blobs on this
          page; Pricing already has no overflow-hidden of its own - see
          Pricing.tsx - so nothing on that side clips it either).
          overflow-hidden dropped from this section for the same reason as
          the others: it was clipping the blur into a hard line right at
          the boundary. opacity-40 (was 30 - the site's standard glow
          strength, see WaterDaySchedule.tsx for the full 3-tier scale) so
          this reads the same as every other supporting-section glow
          instead of one step dimmer for no particular reason. */}
      <Blob
        variant="ray"
        depth="deep"
        className="-top-28 left-[18%] h-[500px] w-[300px] md:h-[620px] md:w-[420px]"
      />
      <Reveal>
        <div className="relative z-10 flex max-w-2xl flex-col items-center gap-3 text-center">
          <h2 className="font-switzer text-3xl font-extralight tracking-tight text-white md:text-5xl">
            Behind the practice
          </h2>
          <p className="font-switzer text-body font-light leading-relaxed text-white/70">
            {kicker}
          </p>
        </div>
      </Reveal>
      <div className="relative z-10 grid w-full grid-cols-2 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12 lg:grid-cols-4">
        {members.map((member, i) => (
          <Reveal key={member.name} delay={i * 80} className="h-full">
            <TeamCard member={member} index={i} onOpen={setOpenIndex} />
          </Reveal>
        ))}
      </div>

      {openIndex !== null && (
        <ArticleModal
          content={{
            title: DISPLAY_NAME_BY_NAME[members[openIndex].name] ?? members[openIndex].name,
            // Full portrait via `image` (the rectangular hero-photo
            // treatment already built for How It Works), not `avatar` - the
            // small circular crop reads as a footnote, not the header photo
            // a profile panel should open with. "tall" + top-anchored so
            // the full head stays in frame instead of getting cropped off
            // the way the old fixed-height hero did.
            image: members[openIndex].image,
            imageSize: "tall",
            imagePosition:
              MODAL_IMAGE_POSITION_BY_NAME[members[openIndex].name] ??
              (members[openIndex].imagePosition && members[openIndex].imagePosition !== "50% 50%"
                ? members[openIndex].imagePosition
                : "center top"),
            subtitle: members[openIndex].role ? formatRole(members[openIndex].role) : undefined,
            instagram: members[openIndex].instagram ?? undefined,
            // Bare values here (no leading "-") to match the popup's own
            // stat-grid convention - the card is what prepends the minus
            // sign for its compact inline records line.
            stats: members[openIndex].records?.map((record) => ({
              value: record.value,
              label: record.label,
            })),
            sections: members[openIndex].bioSections,
            // Still required by ArticleModalContent's type, but only used
            // as a fallback when `sections` is empty - every team member
            // has bioSections, so this never actually renders.
            paragraphs: members[openIndex].fullBio,
            qualifications: members[openIndex].qualifications,
          }}
          currentIndex={openIndex}
          total={members.length}
          onClose={() => setOpenIndex(null)}
          onPrev={() => setOpenIndex((members.length + openIndex - 1) % members.length)}
          onNext={() => setOpenIndex((openIndex + 1) % members.length)}
        />
      )}
    </section>
  );
}
