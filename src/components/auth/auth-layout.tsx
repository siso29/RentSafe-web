import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";

export interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen bg-surface lg:grid-cols-[1.15fr_0.95fr]">
      <aside
        aria-label="RentSafe brand visual"
        className="relative hidden overflow-hidden bg-navy lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:p-12"
      >
        <Image
          src="/images/hero-residence.jpg"
          alt="Sunlit modern residential building — illustrative architectural visual"
          fill
          priority
          sizes="55vw"
          className="object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy via-navy/65 to-navy/35"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-bold tracking-tight text-white"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xl">RentSafe</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md text-white">
          <h2 className="text-3xl font-bold leading-tight tracking-tight">
            Trusted rental discovery for Dire Dawa.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            Browse structured rental listings, compare key property details, and
            manage future tenant and landlord workflows in one place.
          </p>
          <p className="mt-6 text-xs text-slate-300/90">
            Illustrative architectural visual — not an active rental listing.
          </p>
        </div>
      </aside>

      <main className="flex min-w-0 flex-col justify-center px-5 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-bold tracking-tight text-navy lg:hidden"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg">RentSafe</span>
            </Link>

            <Link
              href="/properties"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to properties
            </Link>
          </div>

          <header className="mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
}
