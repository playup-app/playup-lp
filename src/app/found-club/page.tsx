"use client";

import { useEffect, useMemo, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { Select } from "@/components/base/select/select";
import ClubhouseIcon from "@/components/foundations/social-icons/clubhouse";
import SnapchatIcon from "@/components/foundations/social-icons/snapchat";
import SignalIcon from "@/components/foundations/social-icons/signal";

type Player = { name: string; phone: string };

type LogoOption = { id: string; label: string; icon: any };

const LOGO_OPTIONS: LogoOption[] = [
  { id: "clubhouse", label: "Clubhouse", icon: ClubhouseIcon },
  { id: "snapchat", label: "Snapchat", icon: SnapchatIcon },
  { id: "signal", label: "Signal", icon: SignalIcon },
];

export default function FoundClubPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [clubName, setClubName] = useState("");
  const [players, setPlayers] = useState<Player[]>([{ name: "", phone: "" }]);
  const [logo, setLogo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = status === "authenticated";

  useEffect(() => {
    // If session is loading, do nothing. If unauthenticated, keep page with prompt.
  }, [status]);

  const isValid = useMemo(() => {
    if (clubName.trim().length < 2) return false;
    if (players.length === 0) return false;
    for (const p of players) {
      if (p.name.trim().length < 2) return false;
      const digits = p.phone.replace(/[^0-9+]/g, "");
      if (digits.length < 8) return false;
    }
    return true;
  }, [clubName, players]);

  const addPlayer = () => setPlayers((arr) => [...arr, { name: "", phone: "" }]);
  const removePlayer = (idx: number) => setPlayers((arr) => arr.filter((_, i) => i !== idx));
  const updatePlayer = (idx: number, patch: Partial<Player>) =>
    setPlayers((arr) => arr.map((p, i) => (i === idx ? { ...p, ...patch } : p)));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/clubs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clubName, players, logo }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error || "Failed to create club");
      }
      setMessage("Club founded successfully! 🎉");
      // Optionally navigate someplace with the created ID
      // router.push(`/clubs/${json.id}`)
      setClubName("");
      setPlayers([{ name: "", phone: "" }]);
      setLogo(null);
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col items-center px-4 py-10 md:px-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-display-sm font-semibold text-primary">Found a club</h1>
        <p className="mt-1 text-secondary">Create your club and register your initial squad.</p>

        {!isAuthenticated && (
          <div className="mt-6 rounded-lg border border-secondary p-4">
            <p className="text-sm text-tertiary">You must be signed in to found a club.</p>
            <div className="mt-3">
              <ButtonUtility onClick={() => signIn("google")}>Sign in with Google</ButtonUtility>
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-6" aria-disabled={!isAuthenticated}>
          <fieldset disabled={!isAuthenticated} className="contents">
            <div>
              <label htmlFor="clubName" className="block text-sm font-medium text-secondary">
                Club name
              </label>
              <input
                id="clubName"
                value={clubName}
                onChange={(e) => setClubName(e.target.value)}
                placeholder="e.g., Downtown FC"
                className="mt-1 block w-full rounded-md border border-secondary bg-primary px-3 py-2 text-primary shadow-xs-skeumorphic outline-none ring-0 placeholder:text-tertiary focus:ring-2 focus:ring-indigo-500"
              />
              <p className="mt-1 text-xs text-tertiary">At least 2 characters.</p>
            </div>

            <div>
              <Select
                label="Club logo (optional)"
                placeholder="Select a logo"
                selectedKey={logo ?? undefined}
                onSelectionChange={(key) => setLogo(key ? String(key) : null)}
                items={LOGO_OPTIONS.map((o) => ({ id: o.id, label: o.label, icon: o.icon }))}
                size="md"
              >
                {(item) => <Select.Item id={item.id} label={item.label} icon={item.icon} />}
              </Select>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-secondary">Players</label>
                <ButtonUtility type="button" onClick={addPlayer}>
                  Add player
                </ButtonUtility>
              </div>

              <div className="mt-3 flex flex-col gap-3">
                {players.map((p, idx) => (
                  <div key={idx} className="rounded-lg border border-secondary p-3">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-secondary" htmlFor={`player-name-${idx}`}>
                          Name
                        </label>
                        <input
                          id={`player-name-${idx}`}
                          value={p.name}
                          onChange={(e) => updatePlayer(idx, { name: e.target.value })}
                          placeholder="Player name"
                          className="mt-1 block w-full rounded-md border border-secondary bg-primary px-3 py-2 text-primary shadow-xs-skeumorphic outline-none placeholder:text-tertiary focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-secondary" htmlFor={`player-phone-${idx}`}>
                          Phone
                        </label>
                        <input
                          id={`player-phone-${idx}`}
                          value={p.phone}
                          onChange={(e) => updatePlayer(idx, { phone: e.target.value })}
                          placeholder="e.g., +1 555 123 4567"
                          className="mt-1 block w-full rounded-md border border-secondary bg-primary px-3 py-2 text-primary shadow-xs-skeumorphic outline-none placeholder:text-tertiary focus:ring-2 focus:ring-indigo-500"
                          inputMode="tel"
                        />
                      </div>
                    </div>
                    {players.length > 1 && (
                      <div className="mt-2">
                        <ButtonUtility type="button" color="tertiary" onClick={() => removePlayer(idx)}>
                          Remove
                        </ButtonUtility>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ButtonUtility type="submit" isDisabled={!isValid || submitting}>
                {submitting ? "Founding…" : "Found club"}
              </ButtonUtility>
              {!isValid && (
                <span className="text-sm text-tertiary">Fill all fields correctly to enable submit.</span>
              )}
            </div>

            {message && <p className="mt-2 text-sm text-green-600">{message}</p>}
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </fieldset>
        </form>

        <div className="mt-8">
          <ButtonUtility color="tertiary" onClick={() => router.push("/")}>Back to Home</ButtonUtility>
        </div>
      </div>
    </div>
  );
}
