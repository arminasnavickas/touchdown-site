import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import WhoWeAre from "@/components/WhoWeAre";
import OurFacility from "@/components/OurFacility";
import HowItWorks from "@/components/HowItWorks";
import WhatYouGet from "@/components/WhatYouGet";
import TrainingRhythm from "@/components/TrainingRhythm";
import WaterDaySchedule from "@/components/WaterDaySchedule";
import DryDaySchedule from "@/components/DryDaySchedule";
import Pricing from "@/components/Pricing";
import MeetOurTeam from "@/components/MeetOurTeam";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import OurFriends from "@/components/OurFriends";
import FloatingActions from "@/components/FloatingActions";
import {
  getSiteContent,
  getFaqItems,
  getTeamMembers,
  getPricingTiers,
  getReviews,
  getScheduleDays,
  getWaterDayCards,
  getDryDayCards,
  getWhatYouGetItems,
  getHowItWorksSteps,
  getGalleryImages,
  getHeroSlides,
  getFacilityPhotos,
  getFriendLogos,
} from "@/lib/content";

// Revalidate content from Sanity every 60s (falls back to hardcoded content
// instantly if Sanity isn't connected yet — see lib/content.ts).
export const revalidate = 60;

export default async function Home() {
  const [
    siteContent,
    faqItems,
    teamMembers,
    pricingTiers,
    reviews,
    scheduleDays,
    waterDayCards,
    dryDayCards,
    whatYouGetItems,
    howItWorksSteps,
    galleryImages,
    heroSlides,
    facilityPhotos,
    friendLogos,
  ] = await Promise.all([
    getSiteContent(),
    getFaqItems(),
    getTeamMembers(),
    getPricingTiers(),
    getReviews(),
    getScheduleDays(),
    getWaterDayCards(),
    getDryDayCards(),
    getWhatYouGetItems(),
    getHowItWorksSteps(),
    getGalleryImages(),
    getHeroSlides(),
    getFacilityPhotos(),
    getFriendLogos(),
  ]);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SportsActivityLocation",
      name: "Touchdown Freediving School",
      url: "https://www.touchdownfreediving.com",
      description: siteContent.metaDescription,
      email: siteContent.footerEmail,
      telephone: siteContent.footerPhone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dahab",
        addressCountry: "EG",
      },
      sameAs: [
        siteContent.socialInstagram,
        siteContent.socialFacebook,
        siteContent.socialTelegram,
      ].filter(Boolean),
    },
    ...(faqItems.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: [item.highlight?.text, ...item.answer].filter(Boolean).join(" "),
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero
  headline={siteContent.heroHeadline}
  subcopy={siteContent.heroSubcopy}
  slides={heroSlides.map((slide) => slide.image)}
  videoUrl={heroSlides.find((slide) => slide.video)?.video ?? null}
/>
      <Gallery images={galleryImages} />
      <WhoWeAre
        heading={siteContent.whoWeAreHeading}
        copy={siteContent.whoWeAreCopy}
        image={siteContent.whoWeAreImage}
        imagePosition={siteContent.whoWeAreImagePosition}
      />
      <HowItWorks
        heading={siteContent.howItWorksHeading}
        subtitle={siteContent.howItWorksSubtitle}
        steps={howItWorksSteps}
      />
      <OurFacility
        heading={siteContent.facilityHeading}
        copy={siteContent.facilityCopy}
        images={facilityPhotos}
      />
      <WhatYouGet items={whatYouGetItems} heading={siteContent.whatYouGetHeading} />
      <TrainingRhythm days={scheduleDays} heading={siteContent.trainingRhythmHeading} />
      <WaterDaySchedule
        cards={waterDayCards}
        heading={siteContent.waterDayHeading}
        subcopy={siteContent.waterDaySubcopy}
      />
      <DryDaySchedule
        cards={dryDayCards}
        heading={siteContent.dryDayHeading}
        subcopy={siteContent.dryDaySubcopy}
      />
      <Pricing tiers={pricingTiers} kicker={siteContent.pricingKicker} contactEmail={siteContent.footerEmail} />
      <MeetOurTeam members={teamMembers} kicker={siteContent.teamKicker} />
      {/* showReviews: a Sanity toggle (Site Content > Show Reviews section)
          so the whole section can be hidden/brought back later without a
          code change - see app/(site)/layout.tsx for the matching nav/
          footer link filtering. */}
      {siteContent.showReviews && (
        <Reviews reviews={reviews} subtitle={siteContent.reviewsSubtitle} />
      )}
      <Faq items={faqItems} contactEmail={siteContent.footerEmail} />
      <OurFriends logos={friendLogos} heading={siteContent.friendsHeading} />
      <FloatingActions />
    </main>
  );
}
