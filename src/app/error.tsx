"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-2xl px-5 pt-24 text-center">
      <h1 className="font-display text-4xl font-extrabold">Bir şeyler ters gitti</h1>
      <p className="mt-4">Sayfa yüklenirken bir sorun çıktı. Yeniden denemek çoğu zaman yeter.</p>
      <button type="button" onClick={() => retry()} className="mt-6 bg-ink px-6 py-3 font-bold text-paper">
        Yeniden dene
      </button>
    </main>
  );
}
