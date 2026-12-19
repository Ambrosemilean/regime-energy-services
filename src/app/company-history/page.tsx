import Link from "next/link";
import Image from "next/image";
import { createPublicClient } from "@/lib/supabase/public";
import { buildMetadata } from "@/lib/seo";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const revalidate = 60; // ISR: refresh public data every 60s without a full re-render
export const metadata = buildMetadata({
  title: "About Us — Company Profile, History & Milestones",
  description:
    "Company profile of Regime Energy Services Limited (Regime Gas Plant): incorporation, vision, mission, management, and the LPG sales and services that define us.",
  path: "/company-history",
});

/**
 * Structured company profile sections. The copy mirrors the official
 * Regime Gas Plant company profile and is used as a fallback whenever the
 * matching field in the `company_profile` table is empty, so the About Us
 * module is always presented professionally.
 */
type ProfileSection = {
  title: string;
  paragraphs: string[];
};

function buildProfileSections(profile: {
  short_description: string | null;
  full_description: string | null;
  vision: string | null;
  mission: string | null;
}): ProfileSection[] {
  const sections: ProfileSection[] = [];

  const introduction =
    profile.full_description?.trim() || profile.short_description?.trim();

  if (introduction) {
    sections.push({
      title: "Company Profile",
      paragraphs: introduction.split(/\n\s*\n/).filter(Boolean),
    });
  } else {
    sections.push({
      title: "Company Profile",
      paragraphs: [
        "Liquefied Petroleum Gas otherwise known as cooking gas is the cleanest form of fossil fuel and is therefore highly recommended by government for use in homes because of its very low carbon emission index.",
        "In order to encourage its use among the vast population of Nigerians, especially those who are resident in the South East, Regime Energy Services Limited, owners of Regime Gas Plant, is making tremendous efforts at making sure cooking gas is easily affordable and accessible to the ever-growing and teeming population of urban dwellers.",
      ],
    });
  }

  sections.push({
    title: "Incorporation",
    paragraphs: [
      "The company was incorporated on the 19th day of August, 2015 as a company limited by shares with the name “REGIME ENERGY SERVICE LIMITED” under RC No. 1281856. The principal activities of the company include the marketing and distribution of petroleum products, cooking gas and its accessories, plus other support services.",
      "The company commenced operation on the 10th day of April, 2017 and has branches in Owerri, Imo State.",
    ],
  });

  sections.push({
    title: "Management",
    paragraphs: [
      "Regime Gas Plant has a highly qualified management team headed by the Chairman, Chief (Dr.) Chika Emenike, and the Director, Lolo Prisca Emenike. In addition, the Managing Director, Mr. Michael Chigbogu Chukwuma (B.Tech/MSc/HSE), oversees the daily operations of all the branches.",
      "The management team also includes all the branch managers in each branch of the establishment.",
    ],
  });

  sections.push({
    title: "Sales and Services",
    paragraphs: [
      "We sell high quality gas (LPG) — the right type of gas prescribed by the DPR for domestic use, not the type made for industrial use such as propane, which is highly explosive. Our cooking gas is sold at the best possible price to all our customers. Additionally, we sell high quality cylinders and accessories approved by the Standards Organisation of Nigeria.",
      "Our service-oriented and courteous staff give our customers friendly service. These staff are highly trained to serve our esteemed customers. In all our services, 100% metre accuracy is never compromised. We equally render “Home Delivery Service” and “Bulk Service Delivery” with our delivery van and bobtail truck, respectively.",
      "Our highly trained staff have the capacity to efficiently service faulty cylinders and repair cookers and burners. This leaves beautiful smiles on the faces of our customers each time they visit.",
      "Most of the explosions that have occurred in gas plants have been attributed to the refilling of locally made cylinders. Therefore, at Regime Gas Plant we do not sell or refill locally made cylinders because they are not approved by SON. We do this because the safety of our customers and staff alike is paramount to us.",
      "All these sales and services are safely achieved in our spacious, safe and friendly service environment.",
    ],
  });

  return sections;
}

export default async function CompanyHistoryPage() {
  const supabase = await createPublicClient();

  const [{ data: company }, { data: milestones }] = await Promise.all([
    supabase
      .from("company_profile")
      .select(
        "company_name, tagline, logo_url, short_description, full_description, vision, mission"
      )
      .eq("is_active", true)
      .limit(1)
      .maybeSingle(),

    supabase
      .from("company_history")
      .select("id, year, title, description, image_url, alt_text, display_order")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .order("year", { ascending: true }),
  ]);

  const companyName =
    company?.company_name || "Regime Energy Services";

  type CompanyRow = {
    company_name: string;
    tagline: string | null;
    logo_url: string | null;
    short_description: string | null;
    full_description: string | null;
    vision: string | null;
    mission: string | null;
  };

  const profile = (company ?? {
    company_name: "Regime Energy Services",
    tagline: null,
    logo_url: null,
    short_description: null,
    full_description: null,
    vision: null,
    mission: null,
  }) as CompanyRow;

  const profileSections = buildProfileSections(profile);

  const visionStatement =
    profile.vision?.trim() ||
    "To maintain global leadership position in the oil and gas industry with the provision of finest products and services.";

  const missionStatement =
    profile.mission?.trim() ||
    "To provide high quality products and services in the oil and gas industry for the common good of our esteemed customers.";

  type MilestoneRow = {
    id: string;
    year: string;
    title: string;
    description: string | null;
    image_url: string | null;
    alt_text: string | null;
  };

  const milestoneList = (milestones ?? []) as MilestoneRow[];

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <SiteHeader currentPath="/company-history" />

      <main className="flex-1">
      {/* Hero — layered gradient design */}
      <section className="relative overflow-hidden bg-blue-950 px-4 pb-28 pt-16 text-white sm:px-6 sm:pb-36 sm:pt-24">
        {/* Decorative layers */}
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-red-600/20 blur-3xl" aria-hidden="true" />
        <div className="absolute right-1/4 top-1/3 h-40 w-40 rounded-full bg-yellow-400/10 blur-2xl" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Bottom curve into the next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-white sm:h-24"
          style={{ clipPath: "ellipse(60% 100% at 50% 100%)" }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-yellow-300">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-300" aria-hidden="true" />
            About Us
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            The Journey of{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
              {companyName}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
            Every milestone tells a story of growth, dedication, and service.
            Discover the key moments that have shaped our journey in the LPG
            and energy services industry.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Our beginnings", "Our progress", "Our future"].map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Floating highlight stats strip — overlaps the hero curve */}
      <section className="relative z-10 mx-auto -mt-20 max-w-5xl px-4 sm:-mt-24 sm:px-6">
        <div className="grid gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:grid-cols-3 sm:p-8">
          {[
            { value: "2015", label: "Incorporated" },
            { value: "2017", label: "Operations began" },
            { value: "100%", label: "Metre accuracy" },
          ].map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Profile — layered, icon-led sections */}
      <section className="bg-gray-50 px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-950 sm:text-4xl">
              Company Profile
            </h2>

            {profile.tagline ? (
              <p className="mt-3 text-lg font-semibold text-blue-800">
                {profile.tagline}
              </p>
            ) : null}

            <div
              className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 to-red-500"
              aria-hidden="true"
            />
          </div>

          {/* Vision & Mission — icon cards with accent layers */}
          <div className="mb-12 grid gap-6 md:grid-cols-2">
            {[
              {
                label: "Our Vision",
                text: visionStatement,
                icon: (
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                ),
                circle: (
                  <>
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                  </>
                ),
                accent: "from-blue-600 to-blue-400",
                chip: "bg-blue-50 text-blue-700",
              },
              {
                label: "Our Mission",
                text: missionStatement,
                icon: (
                  <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                ),
                circle: null,
                accent: "from-red-600 to-orange-400",
                chip: "bg-red-50 text-red-700",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                <div
                  className={`absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${card.accent} opacity-10 transition group-hover:scale-125`}
                  aria-hidden="true"
                />

                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} text-white shadow-md`}
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    {card.icon}
                    {card.circle}
                  </svg>
                </div>

                <p
                  className={`mt-5 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${card.chip}`}
                >
                  {card.label}
                </p>

                <p className="mt-4 leading-7 text-gray-700">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            {profileSections.map((section, sIndex) => (
              <article
                key={section.title}
                className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:shadow-md sm:p-8"
              >
                {/* Left accent layer */}
                <div
                  className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-blue-700 to-red-500"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-sm font-extrabold text-blue-800"
                    aria-hidden="true"
                  >
                    {String(sIndex + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-xl font-bold text-gray-950 sm:text-2xl">
                    {section.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-4 border-t border-gray-100 pt-5">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="leading-7 text-gray-600 sm:text-[15px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-red-600">
              Our Journey
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-950 sm:text-4xl">
              Milestones That Define Us
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Explore the important events and achievements that have
              contributed to the development of Regime Energy Services.
            </p>
          </div>

          {!milestones || milestones.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-800">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13H4V6a1 1 0 0 1 1-1Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Our Story Is Coming Together
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600">
                Our company milestones will appear here as they are added and
                published by our team.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex rounded-lg bg-blue-700 px-7 py-3 font-bold text-white transition hover:bg-blue-800"
              >
                Return Home
              </Link>
            </div>
          ) : (
            <ol className="relative space-y-8 border-l-2 border-blue-100 pl-6 sm:space-y-10 sm:pl-9">
              {milestoneList.map((milestone, index) => (
                <li key={milestone.id} className="relative">
                  {/* Timeline marker */}
                  <span className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-white bg-blue-700 ring-2 ring-blue-100 sm:-left-[46px] sm:h-5 sm:w-5">
                    <span className="sr-only">
                      Milestone {index + 1}
                    </span>
                  </span>

                  {/* Milestone card — image on the left, description on
                      the right, stacking vertically on small screens */}
                  <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md">
                    <div className="flex flex-col md:flex-row">
                      {/* Image — left side */}
                      {milestone.image_url && (
                        <div className="relative aspect-[4/3] w-full shrink-0 md:aspect-auto md:w-72 lg:w-80">
                          <Image
                            src={milestone.image_url}
                            alt={
                              milestone.alt_text ||
                              milestone.title ||
                              "Regime Energy Services milestone"
                            }
                            fill
                            quality={85}
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="object-cover"
                          />
                        </div>
                      )}

                      {/* Year, title and description — right side */}
                      <div className="flex-1 p-5 sm:p-7">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-extrabold text-blue-800">
                            {milestone.year}
                          </span>

                          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Milestone{" "}
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-bold leading-snug text-gray-950 sm:text-2xl">
                          {milestone.title}
                        </h3>

                        {milestone.description && (
                          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-600 sm:text-base">
                            {milestone.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Contact Call to Action — layered gradient card */}
      <section className="relative overflow-hidden bg-gray-50 px-4 pb-16 sm:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-blue-950 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-blue-600/30 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-red-600/20 blur-3xl" aria-hidden="true" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">
              Looking Ahead
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Be Part of Our Next Chapter
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-blue-100">
              Contact {companyName} for dependable LPG supply, distribution,
              and energy services.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center rounded-xl bg-gradient-to-r from-yellow-400 to-orange-400 px-7 py-3 font-bold text-blue-950 shadow-lg transition hover:brightness-110"
            >
              Contact Our Team
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}