import { Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";

export interface FooterGroup {
  title: string;
  links: { label: string; href: string }[];
}

const DEFAULT_GROUPS: FooterGroup[] = [
  {
    title: "Marketplace",
    links: [
      { label: "Explore properties", href: "#marketplace-preview" },
      { label: "Houses", href: "#marketplace-preview" },
      { label: "Apartments", href: "#marketplace-preview" },
      { label: "Rooms", href: "#marketplace-preview" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "For tenants", href: "#dashboard-preview" },
      { label: "For landlords", href: "#dashboard-preview" },
      { label: "Listing guidelines", href: "#layout-preview" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Safety information", href: "#feedback-preview" },
      { label: "Report a listing", href: "#feedback-preview" },
      { label: "Platform documentation", href: "#top" },
    ],
  },
];

export function SiteFooter({
  groups = DEFAULT_GROUPS,
  year = 2026,
}: {
  groups?: FooterGroup[];
  year?: number;
}) {

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-flex items-center gap-2.5 font-bold tracking-tight text-navy">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg">RentSafe</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              A rental housing discovery and tenant management platform built
              for Dire Dawa, Ethiopia.
            </p>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-navy">{group.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>&copy; {year} RentSafe. Preview environment — illustrative UI only.</p>
          <p>Dire Dawa case study</p>
        </div>
      </Container>
    </footer>
  );
}
