import { FileText, LayoutGrid, SlidersHorizontal, Users } from "lucide-react";
import { Container } from "@/components/ui/container";

const BENEFITS = [
  {
    icon: FileText,
    title: "Clear property information",
    description:
      "Structured pricing in ETB, room counts, neighborhood details, and availability status.",
  },
  {
    icon: SlidersHorizontal,
    title: "Easier property discovery",
    description:
      "Filter by location, property type, and monthly budget without scrolling through clutter.",
  },
  {
    icon: LayoutGrid,
    title: "Organized rental applications",
    description:
      "Designed to replace scattered messages with a single, trackable application workflow.",
  },
  {
    icon: Users,
    title: "Dedicated experiences",
    description:
      "Focused tools planned for both tenants and landlords across web and mobile.",
  },
];

export function PlatformBenefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="py-16 sm:py-20"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Why RentSafe
            </p>
            <h2
              id="benefits-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl"
            >
              Built for clarity, not guesswork.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              RentSafe brings structured listings, transparent details, and
              shared workflows to rental housing in Dire Dawa.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-subtle)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-navy">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
