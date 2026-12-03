import Link from "next/link";
import { InstagramIcon, TelegramIcon, FacebookIcon, WhatsappIcon } from "./SocialIcons";
import BookInButton from "./BookInButton";
import Blob from "./Blob";
import NewsletterSignup from "./NewsletterSignup";
import type { FooterLink } from "@/lib/content";

const logo = "/images/logo-white.svg";

// Resolved by stable link id rather than displayed label so CMS renames
// never break section navigation.
const hrefById: Record<string, string> = {
  "about-us": "/#about-us",
  team: "/#team",
  reviews: "/#reviews",
  faq: "/#faq",
  "how-it-works": "/#courses",
  schedule: "/#schedule",
  prices: "/#prices",
  blog: "/blog",
  "privacy-policy": "/privacy",
  "terms-and-conditions": "/terms",
};

function LinkColumn({ links }: { links: FooterLink[] }) {
  return (
    <ul className="flex flex-col items-start gap-2">
      {links.map((link) => (
        <li key={link.id}>
          <Link
            href={hrefById[link.id] ?? "#"}
            data-fab-avoid
            className="font-switzer text-ui font-light text-white/60 transition hover:text-cta"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({
  email,
  phone,
  location,
  tagline,
  ctaSubcopy,
  instagram,
  telegram,
  facebook,
  whatsapp,
  aboutLinks,
  experienceLinks,
  legalLinks,
}: {
  email: string;
  phone: string;
  location: string;
  tagline: string;
  ctaSubcopy: string;
  instagram: string;
  telegram: string;
  facebook: string;
  whatsapp: string;
  aboutTitle?: string;
  aboutLinks: FooterLink[];
  experienceTitle?: string;
  experienceLinks: FooterLink[];
  legalLinks: FooterLink[];
  contactTitle?: string;
}) {
  const socials = [
    { href: instagram, label: "Instagram", icon: <InstagramIcon /> },
    { href: telegram, label: "Telegram", icon: <TelegramIcon /> },
    { href: facebook, label: "Facebook", icon: <FacebookIcon /> },
    { href: whatsapp, label: "WhatsApp", icon: <WhatsappIcon /> },
  ].filter((item) => Boolean(item.href));

  return (
    <footer id="site-footer" className="relative flex w-full flex-col items-center overflow-x-clip text-white">
      <Blob
        variant="ray"
        depth="deep"
        className="-top-16 left-[12%] h-[420px] w-[260px] md:h-[520px] md:w-[380px]"
      />

      {/* Subtle horizon hairline separating the page body from the footer */}
      <div className="relative z-10 h-px w-full shrink-0 bg-gradient-to-r from-transparent via-aquatic/35 to-transparent" />

      <div className="relative z-10 flex w-full flex-col gap-12 px-6 pt-14 pb-6 md:px-16 lg:gap-14 lg:pt-20">
        {/* Primary band: Booking CTA paired with direct contact & social channels */}
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <div className="flex flex-col gap-2">
              <p className="font-switzer text-4xl font-extralight tracking-tight text-white md:text-6xl">
                {tagline}
              </p>
              <p className="font-switzer text-body font-light leading-relaxed text-white/70">
                {ctaSubcopy}
              </p>
            </div>
            <BookInButton className="w-fit" />
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <div className="flex flex-col items-start gap-1.5 lg:items-end">
              <a
                href={`mailto:${email}`}
                className="font-switzer text-subhead font-medium text-cta transition hover:text-white md:text-[19px]"
              >
                {email}
              </a>
              <a
                href={`tel:${phone}`}
                className="font-switzer text-body font-light text-white/80 transition hover:text-cta"
              >
                {phone}
              </a>
              <p className="font-switzer text-ui font-light text-white/55">
                {location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex size-10 items-center justify-center rounded-full bg-white/[0.06] text-white/80 transition hover:bg-white/[0.12] hover:text-cta md:size-11 [&>svg]:size-5"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Supporting band: quiet navigation columns + secondary newsletter signup */}
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="grid grid-cols-2 gap-8 sm:max-w-sm lg:col-span-7 lg:max-w-md">
            <LinkColumn links={aboutLinks} />
            <LinkColumn links={experienceLinks} />
          </div>

          <div className="flex w-full flex-col gap-3 lg:col-span-5">
            <div className="flex flex-col gap-0.5">
              <p className="font-switzer text-subhead font-medium text-white/85">
                Stay in the loop
              </p>
              <p className="font-switzer text-ui font-light text-white/50">
                Diving tips, course updates and Dahab stories, straight to your inbox.
              </p>
            </div>
            <NewsletterSignup className="w-full" />
          </div>
        </div>

        {/* Footnote bar: inline wordmark, copyright, legal links, credits, and back to top */}
        <div className="flex w-full flex-col items-start justify-between gap-4 pt-4 md:flex-row md:items-center md:gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-switzer text-micro font-light text-white/35">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="Touchdown" className="h-4 w-auto select-none opacity-30" />
            <p>© {new Date().getFullYear()} Touchdown Space. All rights reserved.</p>
            {legalLinks.map((link) => (
              <Link
                key={link.id}
                href={hrefById[link.id] ?? "#"}
                className="text-white/45 transition hover:text-cta"
              >
                {link.label}
              </Link>
            ))}
            <p>
              Website design by{" "}
              <a
                href="https://arminas.website"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Arminas
              </a>
              . Pictures by{" "}
              <a
                href="https://eslampiko.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Eslam Piko
              </a>
              .
            </p>
          </div>

          <a
            href="#"
            aria-label="Back to top"
            className="group/top flex shrink-0 items-center gap-2 font-switzer text-meta font-medium text-white/55 transition hover:text-white"
          >
            <span>Back to top</span>
            <span className="flex size-8 items-center justify-center rounded-full bg-white/[0.06] transition group-hover/top:bg-white/[0.12] group-hover/top:text-cta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
                <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
