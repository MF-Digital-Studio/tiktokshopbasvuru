import type { FieldDef } from "@/content/forms";
import { CategoryField } from "./category-field";
import { En } from "./en";

const line =
  "mt-1.5 block w-full min-w-0 scroll-mt-28 scroll-mb-10 rounded-xl border border-line bg-soft px-3.5 text-base transition-[border-color,background-color,box-shadow] placeholder:text-grey hover:border-grey/50 focus:border-ink focus:bg-paper focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_35%,transparent)] focus:outline-none";

export function FormField({ field, value }: { field: FieldDef; value?: string }) {
  if (field.type === "multi") {
    return (
      <div className="col-span-full">
        {/* Gönderim hatasında seçimler korunur. */}
        <CategoryField key={value ?? ""} field={field} value={value} />
      </div>
    );
  }

  const common = {
    name: field.name,
    required: !field.optional,
    maxLength: field.maxLength,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    autoCapitalize: field.autoCapitalize,
    defaultValue: value,
  };

  return (
    // Etiket iki satıra düşse de yan yana duran alanların çizgisi aynı hizada kalır.
    <label className={`flex min-w-0 flex-col justify-end ${field.half ? "" : "col-span-full"}`}>
      <span className="text-sm font-bold">
        <En>{field.label}</En>
        {!field.optional && <span aria-hidden="true"> *</span>}
      </span>
      {field.type === "select" ? (
        <select
          // Gönderim hatasında React seçimi sıfırlamasın.
          key={value}
          name={field.name}
          required={!field.optional}
          defaultValue={value ?? ""}
          className={`${line} h-12`}
        >
          {/* İsteğe bağlı alanda seçim geri alınabilsin. */}
          <option value="" disabled={!field.optional}>
            {field.placeholder}
          </option>
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...common} rows={3} className={`${line} min-h-24 resize-y py-2 leading-relaxed`} />
      ) : (
        <input
          {...common}
          type={field.type === "number" ? "text" : field.type}
          inputMode={field.type === "number" ? "numeric" : field.inputMode}
          pattern={field.type === "number" ? "\\d[\\d.,\\s]*" : undefined}
          title={field.type === "number" ? "Yalnızca rakam yaz." : undefined}
          spellCheck={field.autoCapitalize === "none" ? false : undefined}
          className={`${line} h-12 appearance-none`}
        />
      )}
    </label>
  );
}
