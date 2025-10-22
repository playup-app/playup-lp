import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

function validatePhone(phone: unknown): phone is string {
  return typeof phone === "string" && phone.replace(/[^0-9+]/g, "").length >= 8;
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let data: any;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const errors: Record<string, string> = {};

  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const clubName = (data as any).clubName;
  const players = (data as any).players;
  const logo = (data as any).logo;

  if (typeof clubName !== "string" || clubName.trim().length < 2) {
    errors.clubName = "Club name must be at least 2 characters";
  }

  if (!Array.isArray(players) || players.length === 0) {
    errors.players = "At least one player is required";
  }

  const normalizedPlayers: { name: string; phone: string }[] = [];
  if (Array.isArray(players)) {
    players.forEach((p: any, idx: number) => {
      const name = p?.name;
      const phone = p?.phone;
      if (typeof name !== "string" || name.trim().length < 2) {
        errors[`players.${idx}.name`] = "Player name must be at least 2 characters";
      }
      if (!validatePhone(phone)) {
        errors[`players.${idx}.phone`] = "Phone must contain at least 8 digits";
      }
      normalizedPlayers.push({ name: String(name ?? ""), phone: String(phone ?? "") });
    });
  }

  if (logo !== undefined && logo !== null && typeof logo !== "string") {
    errors.logo = "Logo must be a string identifier";
  }

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Validation failed", details: errors }, { status: 400 });
  }

  const created = {
    id: crypto.randomUUID(),
    clubName: clubName.trim(),
    players: normalizedPlayers,
    logo: typeof logo === "string" && logo.trim().length ? logo.trim() : null,
    owner: session.user?.email ?? null,
    createdAt: new Date().toISOString(),
  };

  // NOTE: Persistence not implemented; this is a stub echo response
  return NextResponse.json(created, { status: 201 });
}
