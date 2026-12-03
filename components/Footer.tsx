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

export default function Footer({
  email,
  phone,
  location,
  tagline,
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
  ctaSubcopy?: string;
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

  const navLinks = [...aboutLinks, ...experienceLinks, ...legalLinks];

  return (
    <footer id="site-footer" className="relative flex w-full flex-col items-center overflow-hidden text-white">
      <Blob
        variant="ray"
        depth="deep"
        className="-top-10 left-[12%] h-[360px] w-[260px] md:h-[300px] md:w-[340px]"
      />

      <div className="relative z-10 flex w-full flex-col gap-7 px-6 pt-8 pb-5 md:px-16 lg:gap-10 lg:pt-14 lg:pb-6">
        {/* Single unified band: desktop uses matched rows so headings, CTAs, and bottom nav/contact sit inline horizontally; mobile groups pairs cleanly */}
        <div className="grid w-full grid-cols-1 gap-3.5 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-5">
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="font-switzer text-4xl font-extralight leading-none tracking-tight text-white md:text-6xl">
              {tagline}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-center">
            <BookInButton className="w-fit" />
          </div>

          {navLinks.length > 0 && (
            <nav aria-label="Footer navigation" className="hidden pt-2 lg:col-span-7 lg:col-start-1 lg:row-start-3 lg:block lg:self-start">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={hrefById[link.id] ?? "#"}
                      data-fab-avoid
                      className="font-switzer text-meta font-light text-white/55 transition hover:text-cta"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="pt-3 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-end lg:pt-0">
            <p className="font-switzer text-subhead font-medium leading-none text-white/85">
              Stay in the loop
            </p>
          </div>

          <div className="w-full lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-center">
            <NewsletterSignup className="w-full" />
          </div>

          <div className="flex w-full flex-col items-start gap-3 pt-2 lg:col-span-5 lg:col-start-8 lg:row-start-3 lg:self-start lg:pt-2">
            <div className="flex flex-col items-start gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-5 sm:gap-y-1">
              <a
                href={`mailto:${email}`}
                className="font-switzer text-meta font-medium text-cta transition hover:text-white"
              >
                {email}
              </a>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:contents">
                <a
                  href={`tel:${phone}`}
                  className="font-switzer text-meta font-light text-white/75 transition hover:text-cta"
                >
                  {phone}
                </a>
                <span className="font-switzer text-meta font-light text-white/55">
                  {location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex size-[36px] items-center justify-center rounded-full bg-white/[0.06] text-white/80 transition hover:bg-white/[0.12] hover:text-cta [&>svg]:size-[17px]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footnote bar: logo + Back to top share first row below lg; single inline bar on desktop */}
        <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2.5 pt-2 lg:flex-nowrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="Touchdown" className="order-1 h-4 w-auto shrink-0 select-none opacity-30" />

          <a
            href="#"
            aria-label="Back to top"
            className="group/top order-2 flex shrink-0 items-center gap-2 font-switzer text-meta font-medium text-white/55 transition hover:text-white lg:order-3"
          >
            <span>Back to top</span>
            <span className="flex size-8 items-center justify-center rounded-full bg-white/[0.06] transition group-hover/top:bg-white/[0.12] group-hover/top:text-cta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
                <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>

          <div className="order-3 flex w-full flex-col gap-1 font-switzer text-micro font-light leading-relaxed text-white/40 lg:order-2 lg:mr-auto lg:w-auto lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-4 lg:gap-y-0.5 lg:text-white/35">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:contents">
              <p>
                © {new Date().getFullYear()} Touchdown
                <span className="hidden sm:inline"> Space. All rights reserved.</span>
              </p>
              {legalLinks.map((link) => (
                <Link
                  key={link.id}
                  href={hrefById[link.id] ?? "#"}
                  className="text-white/55 transition hover:text-cta lg:hidden"
                >
                  {link.label}
                </Link>
              ))}
            </div>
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
        </div>
      </div>
    </footer>
  );
}
