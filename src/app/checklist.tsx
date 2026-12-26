"use client";

import { useState } from "react";
import { checklist, roleHash, type Role } from "@/content/site";

export function Checklist() {
  const [role, setRole] = useState<Role>("brand");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const items = checklist[role].items;
  const count = items.filter((item) => done[role + item.title]).length;

  return (
    <div className="border-2 border-ink bg-paper shadow-[8px_8px_0_var(--color-kraft)]">
      <div className="flex border-b-2 border-ink">
        {(Object.keys(checklist) as Role[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={role === key}
            onClick={() => setRole(key)}
            className="flex-1 px-3 py-3 font-mono text-sm font-bold uppercase aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {checklist[key].tab}
          </button>
        ))}
      </div>
      <ul>
        {items.map((item) => (
          <li key={role + item.title} className="border-b border-dashed border-ink/40">
            <label className="flex cursor-pointer gap-4 px-5 py-4 hover:bg-kraft-light/60">
              <input
                type="checkbox"
                className="mt-1 size-5 shrink-0 accent-post"
                checked={done[role + item.title] ?? false}
                onChange={(e) => setDone({ ...done, [role + item.title]: e.target.checked })}
              />
              <span>
                <span className="block font-bold">{item.title}</span>
                <span className="block text-sm text-ink/75">{item.text}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="px-5 py-5">
        <div className="flex justify-between font-mono text-xs font-bold uppercase" aria-live="polite">
          <span>Koli doluluğu</span>
          <span>
            {count} / {items.length}
          </span>
        </div>
        <div className="mt-2 h-4 border-2 border-ink">
          <div className="h-full bg-post transition-[width]" style={{ width: `${(count / items.length) * 100}%` }} />
        </div>
        <p className="mt-3 text-sm">
          Eksik madde başvurmana engel değil.{" "}
          <a href={`#${roleHash[role]}`} className="font-bold underline decoration-post decoration-2 underline-offset-4">
            Forma geç
          </a>
        </p>
      </div>
    </div>
  );
}
