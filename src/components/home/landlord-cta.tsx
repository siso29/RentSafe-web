import { ArrowRight, Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";

export function LandlordCta() {
  return (
    <section
      id="for-landlords"
      aria-labelledby="landlord-cta-heading"
      className="pb-16 sm:pb-24"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white shadow-[var(--shadow-elevated)] sm:px-12 sm:py-16">
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                For property owners
              </div>
              <h2
                id="landlord-cta-heading"
                className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                List your property with RentSafe.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Present structured rental listings, manage availability, and
                review tenant applications from one organized workspace. Online
                landlord onboarding launches with backend integration.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <a
                href="#featured-listings"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Preview listings
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center justify-center rounded-[12px] border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Learn how it works
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
