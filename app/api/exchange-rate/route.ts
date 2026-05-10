import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const to = searchParams.get("to");

  if (!to) {
    return NextResponse.json({ error: "Missing 'to' param" }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://api.frankfurter.app/latest?from=USD&to=${to}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) throw new Error(`Frankfurter returned ${res.status}`);

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("[exchange-rate]", err);
    return NextResponse.json({ error: "Failed to fetch rate" }, { status: 502 });
  }
}
