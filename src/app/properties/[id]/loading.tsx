import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function PropertyDetailsLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1 py-8 sm:py-12" aria-busy="true" aria-label="Loading property details">
        <Container>
          <Skeleton className="mb-6 h-4 w-56" />
          <div className="mb-6 space-y-3">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-28 rounded-full" />
            </div>
            <Skeleton className="h-10 w-3/4 max-w-xl" />
            <Skeleton className="h-4 w-48" />
          </div>

          <Skeleton className="aspect-[16/9] w-full rounded-3xl" />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_0.9fr]">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Skeleton className="h-20 rounded-2xl" />
                <Skeleton className="h-20 rounded-2xl" />
                <Skeleton className="h-20 rounded-2xl" />
              </div>
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-36 w-full rounded-2xl" />
            </div>
            <Skeleton className="h-72 w-full rounded-2xl" />
          </div>
        </Container>
      </main>
      <SiteFooter year={2026} />
    </div>
  );
}
