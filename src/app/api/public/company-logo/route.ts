import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const supabase = await createPublicClient();
    const { data, error } = await supabase
      .from("company_profile")
      .select("logo_url")
      .eq("is_active", true)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Public company logo lookup error:", error);
      return NextResponse.json({ error: "Unable to load the company logo." }, {
        status: 500,
        headers: { "Cache-Control": "no-store, max-age=0" },
      });
    }

    return NextResponse.json(
      { logo_url: data?.logo_url ?? null },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Public company logo route error:", error);
    return NextResponse.json({ error: "Unable to load the company logo." }, {
      status: 500,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  }
}
