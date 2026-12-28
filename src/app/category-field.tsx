"use client";

import { useState } from "react";
import { MULTI_SEPARATOR, type FieldDef } from "@/content/forms";

// Çoktan seçmeli alan: çıkartma görünümlü onay kutuları.
export function CategoryField({ field, value }: { field: FieldDef; value?: string }) {
  const initial = value ? value.split(MULTI_SEPARATOR) : [];
  const [count, setCount] = useState(initial.length);

  return (
    <fieldset
      onChange={(e) => setCount(e.currentTarget.querySelectorAll("input:checked").length)}
    >
      <legend className="text-xs font-bold text-muted">
        {field.label}
        {!field.optional && <span aria-hidden="true"> *</span>}
      </legend>
      <p className="mt-1 text-xs text-muted" aria-live="polite">
        {count ? `${count} kategori seçtin.` : "Birden fazla seçebilirsin."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {field.options?.map((o, i) => (
          <label key={o} className="relative cursor-pointer">
            <input
              type="checkbox"
              name={field.name}
              value={o}
              defaultChecked={initial.includes(o)}
              // Hiç seçim yokken tarayıcı gönderimi ilk kutuda durdurur.
              required={i === 0 && count === 0 && !field.optional}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none scroll-mt-28 outline-none"
            />
            <span className="pointer-events-none relative flex min-h-10 items-center rounded-full border border-line bg-raised px-4 text-sm font-semibold transition-[translate,border-color,background-color] peer-checked:border-accent peer-checked:bg-accent peer-checked:text-night peer-hover:-translate-y-0.5 peer-hover:border-accent peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
