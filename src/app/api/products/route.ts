import { NextResponse } from "next/server";
import { getAllProducts } from "@/services/catalog.service";
import { siteConfig } from "@/config/site.config";

export async function GET() {
  const products = getAllProducts();

  return NextResponse.json(
    {
      ok: true,
      currency: siteConfig.commerce.currency,
      count: products.length,
      products,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
