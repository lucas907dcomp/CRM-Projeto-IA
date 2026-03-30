import { z } from "zod";

const PayloadSchema = z.object({
  event: z.string().min(1),
  data: z.unknown().optional(),
});

const Rate = {
  windowMs: 60_000,
  max: 120,
};

type Bucket = { resetAt: number; count: number };
const buckets = new Map<string, Bucket>();

function getClientKey(request: Request) {
  const fwd = request.headers.get("x-forwarded-for");
  const ip = fwd?.split(",")[0]?.trim();
  return ip || "unknown";
}

function rateLimit(key: string) {
  const now = Date.now();
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const next: Bucket = { resetAt: now + Rate.windowMs, count: 1 };
    buckets.set(key, next);
    return { ok: true as const, remaining: Rate.max - 1, resetAt: next.resetAt };
  }

  if (existing.count >= Rate.max) {
    return { ok: false as const, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return { ok: true as const, remaining: Rate.max - existing.count, resetAt: existing.resetAt };
}

export async function POST(request: Request) {
  const rl = rateLimit(getClientKey(request));
  if (!rl.ok) {
    return Response.json(
      { ok: false, error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000))),
        },
      },
    );
  }

  const expected = process.env.N8N_WEBHOOK_SECRET ?? "";
  const provided = request.headers.get("x-n8n-secret") ?? "";

  if (!expected || provided !== expected) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = PayloadSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "invalid_payload", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  // MVP: só valida e confirma. Próximo passo: mapear eventos para ações (CRUD / sync).
  return Response.json({ ok: true, received: parsed.data.event });
}

