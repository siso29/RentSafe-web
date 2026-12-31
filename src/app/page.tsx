import { HowItWorks } from "@/components/home/how-it-works";
import { HomepageMarketplace } from "@/components/home/homepage-marketplace";
import { LandlordCta } from "@/components/home/landlord-cta";
import { PlatformBenefits } from "@/components/home/platform-benefits";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const FOOTER_GROUPS = [
  {
    title: "Marketplace",
    links: [
      { label: "Explore properties", href: "/properties" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Why RentSafe", href: "/#benefits" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "For property owners", href: "/#for-landlords" },
      { label: "Web & mobile apps", href: "/#benefits" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Dire Dawa pilot scope", href: "/#top" },
      { label: "Listing guidelines", href: "/#how-it-works" },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <HomepageMarketplace />
        <HowItWorks />
        <PlatformBenefits />
        <LandlordCta />
      </main>
      <SiteFooter groups={FOOTER_GROUPS} year={2026} />
    </div>
  );
}
