import { NextResponse } from "next/server";

interface ContactBody {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
}

function isNonEmptyString(value: unknown, max: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= max;
}

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = isNonEmptyString(body.name, 80);
  const phone = isNonEmptyString(body.phone, 30);
  const email =
    isNonEmptyString(body.email, 120) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim());
  const message = isNonEmptyString(body.message, 2000);

  if (!name || !phone || !email || !message) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
