"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function CompanyLogo({ alt }: { alt: string }) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/public/company-logo", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load the company logo.");
        return response.json() as Promise<{ logo_url: string | null }>;
      })
      .then((data) => {
        if (active) setLogoUrl(data.logo_url);
      })
      .catch(() => {
        if (active) setLogoUrl(null);
      });

    return () => { active = false; };
  }, []);

  if (!logoUrl) return null;

  return (
    <span className="relative block h-12 w-16 shrink-0 overflow-hidden bg-white sm:h-14 sm:w-20">
      <Image src={logoUrl} alt={alt} fill sizes="80px" priority unoptimized className="object-contain" />
    </span>
  );
}
