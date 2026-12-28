"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-2xl px-5 pt-24 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">Bir şeyler ters gitti</h1>
      <p className="mt-4">Sayfa yüklenirken bir sorun çıktı. Yeniden denemek çoğu zaman yeter.</p>
      <button type="button" onClick={() => retry()} className="btn mt-6">
        Yeniden dene
      </button>
    </main>
  );
}
