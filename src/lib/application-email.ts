// Başvuru e-postası: gönderi etiketi görünümünde HTML ve düz metin.
import { brand } from "@/content/site";

export type EmailField = { label: string; value: string; half?: boolean };
export type EmailSection = { title?: string; fields: EmailField[] };

type Input = { title: string; name: string; sections: EmailSection[]; replyTo: string; receivedAt?: Date };

const INK = "#14372c";
const PAPER = "#fffaf0";
const KRAFT = "#d9b98c";
const POST = "#e8542a";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderApplicationEmail({ title, name, sections, replyTo, receivedAt = new Date() }: Input) {
  const when = receivedAt.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "long", timeStyle: "short" });
  const replyHref = `mailto:${encodeURIComponent(replyTo)}?subject=${encodeURIComponent(`Başvurun hakkında: ${title}`)}`;

  const rows = sections
    .map(
      (section) => `
        <tr><td colspan="2" style="padding:20px 0 4px;font-size:13px;font-weight:bold;text-transform:uppercase;color:${POST};">${escapeHtml(section.title ?? "")}</td></tr>` +
        section.fields
          .map(
            (f) => `
        <tr>
          <td valign="top" width="38%" style="padding:8px 8px 8px 0;border-bottom:1px dashed ${KRAFT};font-size:13px;">${escapeHtml(f.label)}</td>
          <td valign="top" style="padding:8px 0;border-bottom:1px dashed ${KRAFT};font-size:15px;font-weight:bold;word-break:break-word;">${escapeHtml(f.value).replace(/\n/g, "<br>")}</td>
        </tr>`,
          )
          .join(""),
    )
    .join("");

  const html = `<!doctype html>
<html lang="tr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:24px 12px;background:${KRAFT};font-family:Arial,Helvetica,sans-serif;color:${INK};">
  <table role="presentation" align="center" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${PAPER};border:2px solid ${INK};">
    <tr><td style="background:${INK};color:${PAPER};padding:20px 24px;">
      <div style="font-size:12px;text-transform:uppercase;">${escapeHtml(brand)}</div>
      <div style="font-size:28px;font-weight:bold;margin-top:6px;">${escapeHtml(title)}</div>
      <div style="font-size:13px;margin-top:4px;">${escapeHtml(name)} · ${escapeHtml(when)}</div>
    </td></tr>
    <tr><td style="padding:4px 24px 24px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
      </table>
      <p style="margin:24px 0 0;"><a href="${escapeHtml(replyHref)}" style="display:inline-block;background:${POST};color:${PAPER};padding:12px 22px;font-weight:bold;text-decoration:none;">Yanıtla</a></p>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    title.toLocaleUpperCase("tr"),
    when,
    ...sections.flatMap((s) => ["", (s.title ?? "").toLocaleUpperCase("tr"), ...s.fields.map((f) => `${f.label}: ${f.value}`)]),
    "",
    "Bu iletiyi yanıtlarsan yanıt başvuru sahibine gider.",
  ].join("\n");

  return { html, text };
}
