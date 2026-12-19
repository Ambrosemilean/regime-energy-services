import Image from "next/image";
import Link from "next/link";
import { createPublicClient } from "@/lib/supabase/public";
import { buildMetadata } from "@/lib/seo";
import QuickActions from "@/components/whatsapp-actions";
import BranchWorldMap from "@/components/branch-world-map";
import TrackedLink from "@/components/analytics/tracked-link";
import TrackedBranchView from "@/components/analytics/tracked-branch-view";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ScrollRow from "@/components/scroll-row";

export const revalidate = 60; // ISR: refresh public data every 60s without a full re-render
export const metadata = buildMetadata({
  title: "Our Branches — Gas Plants in Owerri",
  description:
    "Find Regime Energy Services branch locations in Owerri, Imo State. Call, WhatsApp or get directions to your nearest Regime Gas branch.",
  path: "/branches",
});

export default async function BranchesPage() {
  const supabase = await createPublicClient();

  const { data: branches, error } = await supabase
    .from("branches")
    .select(`
      id,
      name,
      slug,
      address,
      phone,
      whatsapp,
      email,
      google_maps_url,
      latitude,
      longitude,
      image_url,
      description,
      display_order
    `)
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Branches loading error:", error);
  }

  const branchList = (branches ?? []).filter(
    (branch, index, all) =>
      all.findIndex((other) => other.slug === branch.slug) === index
  );

  // Coordinated pastel rotation for branch/location cards.
  const BRANCH_CARD_ROTATION = [
    "regime-card-blue",
    "regime-card-gold",
    "regime-card-sky",
  ] as const;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader currentPath="/branches" />

      <main className="flex-1">
      {/* Analytics: record this branch page visit */}
      <TrackedBranchView />

      {/* Page Introduction */}
      <section className="bg-gray-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            Our Locations
          </p>

          <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            Find a Regime Branch
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Visit a Regime Energy Services location for LPG products,
            gas services, customer support, and other energy solutions.
          </p>

          <div className="mt-8">
            <QuickActions current="branches" />
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        {!error && branchList.length > 0 && (
          <div className="mb-12">
            <div className="mb-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Explore Our Locations
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Branches Across Nigeria
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-gray-600">
                Select a pin to view branch details, contact the team, or open directions.
              </p>
            </div>
            <BranchWorldMap branches={branchList} />
          </div>
        )}

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            Unable to load branch locations at this time.
          </div>
        ) : branchList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 p-12 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No active branches available
            </h2>

            <p className="mt-2 text-gray-500">
              Branch locations will appear here when they are activated
              from the admin dashboard.
            </p>
          </div>
        ) : (
          <ScrollRow ariaLabel="Our branches">
            {branchList.map((branch, index) => {
              const whatsappNumber = branch.whatsapp
                ? branch.whatsapp.replace(/\D/g, "")
                : "";

              const phoneNumber = branch.phone
                ? branch.phone.replace(/\s+/g, "")
                : "";

              const branchHref =
                branch.slug || branch.id
                  ? `/branches/${branch.slug || branch.id}`
                  : null;

              return (
                <article
                  key={branch.id}
                  className={`${BRANCH_CARD_ROTATION[index % BRANCH_CARD_ROTATION.length]} group relative w-80 shrink-0 snap-start overflow-hidden sm:w-96`}
                >
                  {/* Image */}
                  {branch.image_url ? (
                    <div className="regime-card-image relative h-64 w-full rounded-none">
                      <Image
                        src={branch.image_url}
                        alt={branch.name}
                        fill
                        quality={90}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="regime-card-image flex h-64 w-full items-center justify-center rounded-none bg-gradient-to-br from-blue-50 to-blue-100 text-regime-blue">
                      <span className="text-sm font-bold uppercase tracking-widest">
                        {branch.name}
                      </span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-sm font-semibold uppercase tracking-wider text-regime-red">
                      Regime Energy Services
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-regime-blue-dark">
                      {branchHref ? (
                        <Link
                          href={branchHref}
                          className="absolute inset-0 z-10 flex items-start justify-end p-4 opacity-0 focus:opacity-100"
                          aria-label={`View details for ${branch.name}`}
                        >
                          <span className="sr-only">
                            View {branch.name} details
                          </span>
                        </Link>
                      ) : null}
                      <span className="relative z-0">{branch.name}</span>
                    </h2>

                    {branch.description && (
                      <p className="mt-4 leading-7 text-gray-600">
                        {branch.description}
                      </p>
                    )}

                    <div className="mt-6 space-y-4">
                      {/* Address */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Address
                        </p>

                        <p className="mt-1 text-gray-800">
                          {branch.address}
                        </p>
                      </div>

                      {/* Phone */}
                      {branch.phone && (
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Phone
                          </p>

                          <TrackedLink
                            href={`tel:${phoneNumber}`}
                            event="phone_click"
                            label={branch.name}
                            target="_self"
                            className="relative z-20 mt-1 inline-block font-medium text-blue-700 hover:underline"
                          >
                            {branch.phone}
                          </TrackedLink>
                        </div>
                      )}

                      {/* Email */}
                      {branch.email && (
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Email
                          </p>

                          <a
                            href={`mailto:${branch.email}`}
                            className="relative z-20 mt-1 inline-block font-medium text-blue-700 hover:underline"
                          >
                            {branch.email}
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="relative z-20 mt-7 flex flex-wrap gap-3">
                      {whatsappNumber && (
                        <TrackedLink
                          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                            `Hello ${branch.name} branch, I would like to order gas.`
                          )}`}
                          event="whatsapp_click"
                          label={branch.name}
                          className="rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                          Order Gas on WhatsApp
                        </TrackedLink>
                      )}

                      {branch.phone && (
                        <TrackedLink
                          href={`tel:${phoneNumber}`}
                          event="phone_click"
                          label={branch.name}
                          target="_self"
                          className="rounded-lg bg-regime-red px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                        >
                          Call Branch
                        </TrackedLink>
                      )}

                      {branch.google_maps_url && (
                        <TrackedLink
                          href={branch.google_maps_url}
                          event="maps_click"
                          label={branch.name}
                          className="rounded-lg bg-regime-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-regime-blue-dark"
                        >
                          Get Directions
                        </TrackedLink>
                      )}
                    </div>

                    {/* Per-branch map embeds removed — the single branch
                        locator map above is the one map experience. */}

                    {branchHref && (
                      <span className="mt-6 inline-block text-sm font-semibold text-blue-700 group-hover:underline">
                        View Branch Details →
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </ScrollRow>
        )}
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}