"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { formCopy, formDefs, MULTI_SEPARATOR, type FieldDef } from "@/content/forms";
import { domain, roleHash, type Role } from "@/content/site";
import { submitApplication, type FormState } from "./actions";

const roleName: Record<Role, string> = { brand: "Satıcıyım", creator: "Creator’ım" };

const input = "mt-1 w-full border-2 border-ink/50 bg-white px-3 py-2.5 text-base focus:border-ink";

function Field({ field, value, onChange }: { field: FieldDef; value: string; onChange: (v: string) => void }) {
  const label = (
    <>
      {field.label}
      {!field.optional && <span className="text-post"> *</span>}
    </>
  );
  const wide = field.half ? "" : "col-span-2";

  if (field.type === "multi") {
    const picked = value ? value.split(MULTI_SEPARATOR) : [];
    return (
      <fieldset className="col-span-2">
        <legend className="text-sm font-semibold">{label} (birden fazla seçebilirsin)</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {field.options!.map((option) => (
            <label key={option} className="cursor-pointer border-2 border-ink/40 bg-white px-2.5 py-1 text-sm has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-post">
              <input
                type="checkbox"
                name={field.name}
                value={option}
                className="sr-only"
                checked={picked.includes(option)}
                onChange={(e) =>
                  onChange((e.target.checked ? [...picked, option] : picked.filter((p) => p !== option)).join(MULTI_SEPARATOR))
                }
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  const common = {
    name: field.name,
    value,
    required: !field.optional,
    className: input,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  };

  return (
    <label className={`block text-sm font-semibold ${wide}`}>
      {label}
      {field.type === "select" ? (
        <select {...common}>
          <option value="">{field.placeholder}</option>
          {field.options!.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...common} rows={3} maxLength={field.maxLength} placeholder={field.placeholder} autoComplete={field.autoComplete} />
      ) : (
        <input
          {...common}
          type={field.type === "number" ? "text" : field.type}
          inputMode={field.inputMode ?? (field.type === "number" ? "numeric" : undefined)}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          autoCapitalize={field.autoCapitalize}
        />
      )}
    </label>
  );
}

/** Form doldukça güncellenen gönderi etiketi. */
function Label({ role, values, sent }: { role: Role; values: Record<string, string>; sent: boolean }) {
  const sender = [values.name, values.surname].filter(Boolean).join(" ");
  const rows: [string, string | undefined][] = [
    ["Gönderen", sender],
    ["E-posta", values.email],
    role === "brand" ? ["Marka", values.brand] : ["TikTok", values.tiktok],
    ["İçerik", values.category?.split(MULTI_SEPARATOR).join(", ")],
  ];
  return (
    <div className="relative rotate-1 border-2 border-ink bg-paper p-5 font-mono text-sm shadow-[6px_6px_0_rgba(20,55,44,0.25)]" aria-hidden="true">
      <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <div className="flex justify-between border-b-2 border-ink pt-3 pb-2 font-bold uppercase">
        <span>{role === "brand" ? "Satıcı" : "Creator"} kolisi</span>
        <span>TR</span>
      </div>
      <dl>
        {rows.map(([key, value]) => (
          <div key={key} className="border-b border-dashed border-ink/40 py-2">
            <dt className="text-[0.65rem] uppercase opacity-60">{key}</dt>
            <dd className="truncate font-bold">{value || "……………"}</dd>
          </div>
        ))}
      </dl>
      <p className="pt-2 text-[0.65rem] uppercase opacity-60">Alıcı</p>
      <p className="font-bold">{domain}</p>
      <div className="barcode mt-3" />
      {sent && <span className="stamp stamp-in absolute right-4 bottom-16 bg-paper px-3 py-1 text-xl text-post">{formCopy.successTitle}</span>}
    </div>
  );
}

function RoleForm({ role, onAgain }: { role: Role; onAgain: () => void }) {
  const def = formDefs[role];
  const [state, action, pending] = useActionState<FormState, FormData>(submitApplication, { status: "idle" });
  const [values, setValues] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const moved = useRef(false);
  const last = step === def.sections.length - 1;
  const sent = state.status === "success";

  // Adım değişince odak yeni adımın başlığına gider.
  useEffect(() => {
    if (!moved.current) return;
    formRef.current?.querySelector<HTMLElement>(`[data-step="${step}"] h3`)?.focus();
  }, [step]);

  function stepIsValid() {
    const panel = formRef.current!.querySelector(`[data-step="${step}"]`)!;
    for (const el of panel.querySelectorAll<HTMLInputElement>("input, select, textarea")) {
      if (!el.reportValidity()) return false;
    }
    const missing = def.sections[step].fields.find((f) => f.type === "multi" && !f.optional && !values[f.name]);
    if (missing) {
      setProblem(`${formCopy.errorField} ${missing.label}`);
      return false;
    }
    return true;
  }

  function go(next: number) {
    moved.current = true;
    setProblem("");
    setStep(next);
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
      {sent ? (
        <div className="border-2 border-ink bg-paper p-8" role="status">
          <p className="font-display text-4xl font-extrabold">{formCopy.successTitle}</p>
          <p className="mt-3">{formCopy.successText}</p>
          <button type="button" onClick={onAgain} className="mt-6 border-2 border-ink px-5 py-2.5 font-bold hover:bg-ink hover:text-paper">
            {formCopy.again}
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          noValidate
          className="border-2 border-ink bg-paper p-5 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (!stepIsValid()) return;
            if (!last) return go(step + 1);
            setProblem("");
            const data = new FormData(e.currentTarget);
            startTransition(() => action(data));
          }}
        >
          <input type="hidden" name="type" value={role} />
          {/* Bot tuzağı */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />

          <p className="font-mono text-xs font-bold uppercase">
            {def.title} · Adım {step + 1} / {def.sections.length}
          </p>
          <div className="mt-2 flex gap-1" aria-hidden="true">
            {def.sections.map((section, i) => (
              <span key={section.title} className={`h-2 flex-1 ${i <= step ? "bg-post" : "bg-ink/15"}`} />
            ))}
          </div>

          {def.sections.map((section, i) => (
            <div key={section.title} data-step={i} hidden={i !== step}>
              <h3 tabIndex={-1} className="mt-6 font-display text-2xl font-extrabold outline-none">
                {section.title}
              </h3>
              {section.note && <p className="text-sm text-ink/75">{section.note}</p>}
              <div className="mt-4 grid grid-cols-2 gap-4">
                {section.fields.map((field) => (
                  <Field
                    key={field.name}
                    field={field}
                    value={values[field.name] ?? ""}
                    onChange={(v) => setValues((old) => ({ ...old, [field.name]: v }))}
                  />
                ))}
              </div>
            </div>
          ))}

          {last && (
            <label className="mt-5 flex gap-3 text-sm">
              <input type="checkbox" name="notice" required={def.requireNotice} className="mt-0.5 size-5 shrink-0 accent-post" />
              <span>
                <Link href="/gizlilik" target="_blank" className="font-bold underline underline-offset-4">
                  Aydınlatma metnini
                </Link>{" "}
                okudum.{def.requireNotice && <span className="text-post"> *</span>}
              </span>
            </label>
          )}

          <p role="alert" className="mt-4 text-sm font-bold text-post empty:hidden">
            {problem || (state.status === "error" ? state.message : "")}
          </p>

          <div className="mt-6 flex justify-between gap-3">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="border-2 border-ink px-5 py-2.5 font-bold">
                {formCopy.back}
              </button>
            ) : (
              <span />
            )}
            <button type="submit" disabled={pending} className="bg-ink px-6 py-3 font-bold text-paper hover:bg-post disabled:opacity-60">
              {pending ? formCopy.sending : last ? formCopy.submit : formCopy.next}
            </button>
          </div>
        </form>
      )}
      <div className="hidden lg:sticky lg:top-8 lg:block">
        <Label role={role} values={values} sent={sent} />
      </div>
    </div>
  );
}

export function ApplyForm() {
  const [role, setRole] = useState<Role>("brand");
  const [round, setRound] = useState(0);

  // Sayfadaki "satıcı / creator" bağlantıları doğru formu açar.
  useEffect(() => {
    function sync() {
      const hash = window.location.hash.slice(1);
      const next = (Object.keys(roleHash) as Role[]).find((key) => roleHash[key] === hash);
      if (next) setRole(next);
    }
    function onClick(e: MouseEvent) {
      // Adres zaten aynı hash'teyken hashchange oluşmaz; tıklamadan da okunur.
      if (e.target instanceof Element && e.target.closest("a")) window.setTimeout(sync, 0);
    }
    const id = window.setTimeout(sync, 0);
    window.addEventListener("hashchange", sync);
    window.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        {(Object.keys(roleName) as Role[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={role === key}
            onClick={() => setRole(key)}
            className="border-2 border-ink bg-paper px-5 py-2.5 font-bold aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {roleName[key]}
          </button>
        ))}
      </div>
      {/* İki form da açık kalır; taraf değiştirince yazılanlar silinmez. */}
      {(Object.keys(roleName) as Role[]).map((key) => (
        <div key={`${key}-${round}`} hidden={role !== key}>
          <RoleForm role={key} onAgain={() => setRound((n) => n + 1)} />
        </div>
      ))}
    </>
  );
}
