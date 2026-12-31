import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PropertyGallery } from "@/components/property-details/property-gallery";
import {
  PropertyAmenities,
  PropertyDescription,
  PropertyLocation,
  PropertyOverview,
  PropertyRentalTerms,
  PropertySummaryCard,
  RelatedProperties,
} from "@/components/property-details/property-details-sections";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import {
  getPropertyAvailabilityLabel,
  getPropertyById,
  getRelatedProperties,
  MOCK_PROPERTIES,
} from "@/lib/marketplace/mock-properties";

export function generateStaticParams() {
  return MOCK_PROPERTIES.map((property) => ({ id: property.id }));
}

interface PropertyDetailsPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PropertyDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    return {
      title: "Property Not Found",
      description: "The requested illustrative property listing could not be found.",
    };
  }

  return {
    title: property.title,
    description: `Illustrative ${property.propertyType} listing preview in ${property.location} on RentSafe.`,
  };
}

export default async function PropertyDetailsPage({
  params,
}: PropertyDetailsPageProps) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  const related = getRelatedProperties(property, 3);
  const availabilityLabel = getPropertyAvailabilityLabel(property);
  const galleryImages =
    property.images && property.images.length > 0
      ? property.images
      : property.imageUrl
        ? [{ url: property.imageUrl, alt: `${property.title} — illustrative architectural visual` }]
        : [];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1 py-8 sm:py-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-navy">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link
                  href="/properties"
                  className="transition-colors hover:text-navy"
                >
                  Properties
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-medium text-navy truncate max-w-[260px] sm:max-w-none">
                {property.title}
              </li>
            </ol>
          </nav>

          <header className="mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant={
                  property.availability === "available"
                    ? "success"
                    : property.availability === "unavailable"
                      ? "warning"
                      : "neutral"
                }
              >
                {availabilityLabel}
              </Badge>
              <Badge variant="warning">Illustrative listing</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted sm:text-base">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{property.location}, Ethiopia</span>
            </p>
          </header>

          <PropertyGallery
            title={property.title}
            propertyType={property.propertyType}
            images={galleryImages}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_0.9fr] lg:items-start">
            <div className="space-y-8 min-w-0">
              <PropertyOverview property={property} />
              <PropertyDescription property={property} />
              <PropertyAmenities property={property} />
              <PropertyRentalTerms property={property} />
              <PropertyLocation property={property} />
            </div>

            <aside aria-label="Rental summary" className="min-w-0">
              <PropertySummaryCard property={property} />
            </aside>
          </div>

          <RelatedProperties properties={related} />
        </Container>
      </main>

      <SiteFooter year={2026} />
    </div>
  );
}
