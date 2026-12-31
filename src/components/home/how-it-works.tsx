import { ClipboardCheck, Home, Search } from "lucide-react";
import { Container } from "@/components/ui/container";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Discover",
    description:
      "Explore rental homes by neighborhood, property type, and monthly budget.",
  },
  {
    step: "02",
    icon: ClipboardCheck,
    title: "Compare and apply",
    description:
      "Review clear listing details side by side and submit applications when accounts launch.",
  },
  {
    step: "03",
    icon: Home,
    title: "Manage",
    description:
      "Follow application updates and organize maintenance communication in one place.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-y border-border bg-surface py-16 sm:py-20"
    >
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            How RentSafe works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl"
          >
            A clearer path from search to move-in.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="rounded-2xl border border-border bg-background/60 p-6 transition-shadow hover:shadow-[var(--shadow-subtle)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold text-muted">
                  {step}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
