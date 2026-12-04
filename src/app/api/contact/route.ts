import { NextResponse } from "next/server";

interface AuditRequestBody {
  name?: string;
  email?: string;
  website?: string;
  services?: string[];
  budget?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AuditRequestBody;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const website = body.website?.trim() ?? "";
    const services = Array.isArray(body.services) ? body.services : [];

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    if (services.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Please select at least one growth channel." },
        { status: 400 }
      );
    }

    const ticketId = `NX-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      ticketId,
      receivedAt: new Date().toISOString(),
      summary: {
        name,
        email,
        website: website || "Not provided",
        services,
        budget: body.budget || "$3,000 - $7,500/mo",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
