"use client";

import { useState } from "react";

export function SwitchAccount({ login }: { login: string }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signOut() {
    setBusy(true);
    setFailed(false);
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Sign-out failed");
      window.location.replace(login);
    } catch {
      setBusy(false);
      setFailed(true);
    }
  }

  return (
    <>
      <button type="button" disabled={busy} onClick={signOut} className="jd-text mt-2 w-full">
        {busy ? "Signing out…" : "Sign out and use another email"}
      </button>
      {failed && <p role="alert" className="jd-err text-center">Couldn’t sign out. Check your connection and try again.</p>}
    </>
  );
}
