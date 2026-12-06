import type { ContactFields } from "./contact";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Brand colours (inline: email clients ignore stylesheets).
const PLUM = "#2d1d29";
const COPPER = "#ba7a5f";
const COPPER_DARK = "#8f553f";
const MUTED = "#6b5565";
const BORDER = "#ecdfd6";
const CREAM = "#fbf6f2";

/** Builds the internal notification email for one contact-form enquiry. Pure: all visitor input is escaped. */
export function buildContactEmail(v: ContactFields, receivedAt = new Date()) {
  const who = (v.name || v.email).replace(/[\r\n]+/g, " ").trim();
  const when = receivedAt.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const tel = v.phone.replace(/[^\d+]/g, "");
  const replySubject = encodeURIComponent("Re: Your enquiry to Doot");

  const subject = `New enquiry from ${who} | Doot website`;

  const text = [
    `New enquiry from the Doot website`,
    ``,
    `Name:     ${v.name || "(not given)"}`,
    `Mobile:   ${v.phone}`,
    `Email:    ${v.email}`,
    `Received: ${when} IST`,
    ``,
    `Message:`,
    v.message || "(no message)",
    ``,
    `Reply to this email to answer ${who} directly.`,
  ].join("\n");

  const row = (label: string, value: string) => `
              <tr>
                <td style="padding:12px 0;border-bottom:1px solid ${BORDER};width:110px;vertical-align:top;font-size:13px;color:${MUTED};text-transform:uppercase;letter-spacing:.06em">${label}</td>
                <td style="padding:12px 0;border-bottom:1px solid ${BORDER};vertical-align:top;font-size:15px;color:${PLUM}">${value}</td>
              </tr>`;

  const e = {
    name: escapeHtml(v.name || "Not given"),
    phone: escapeHtml(v.phone),
    email: escapeHtml(v.email),
    message: v.message ? escapeHtml(v.message).replace(/\n/g, "<br>") : `<span style="color:${MUTED}">No message</span>`,
    who: escapeHtml(who),
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:${CREAM};font-family:Arial,Helvetica,sans-serif">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${e.who} sent an enquiry: ${escapeHtml((v.message || "no message").slice(0, 90))}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${BORDER}">
        <tr>
          <td style="background:${PLUM};padding:28px 32px">
            <div style="font-size:26px;font-weight:bold;color:${COPPER};letter-spacing:-.5px">D&#8734;t</div>
            <div style="margin-top:6px;font-size:13px;color:#bca8b4;text-transform:uppercase;letter-spacing:.12em">New website enquiry</div>
          </td>
        </tr>
        <tr>
          <td style="padding:32px">
            <h1 style="margin:0 0 6px;font-size:22px;line-height:1.3;color:${PLUM}">${e.who} wants to talk</h1>
            <p style="margin:0 0 24px;font-size:14px;color:${MUTED}">Received ${escapeHtml(when)} IST via the contact form</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row("Name", e.name)}${row("Mobile", `<a href="tel:${escapeHtml(tel)}" style="color:${PLUM};text-decoration:none">${e.phone}</a>`)}${row("Email", `<a href="mailto:${e.email}" style="color:${PLUM};text-decoration:none">${e.email}</a>`)}
            </table>
            <div style="margin-top:24px;font-size:13px;color:${MUTED};text-transform:uppercase;letter-spacing:.06em">Message</div>
            <div style="margin-top:8px;padding:16px 18px;background:${CREAM};border-left:3px solid ${COPPER};border-radius:8px;font-size:15px;line-height:1.6;color:${PLUM}">${e.message}</div>
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px">
              <tr>
                <td style="background:${COPPER};border-radius:999px"><a href="mailto:${e.email}?subject=${replySubject}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:bold;color:${PLUM};text-decoration:none">Reply by email</a></td>
                <td style="width:10px"></td>
                <td style="border:1px solid ${COPPER};border-radius:999px"><a href="tel:${escapeHtml(tel)}" style="display:inline-block;padding:11px 22px;font-size:14px;font-weight:bold;color:${COPPER_DARK};text-decoration:none">Call ${e.phone}</a></td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 32px;background:${CREAM};border-top:1px solid ${BORDER};font-size:12px;line-height:1.6;color:${MUTED}">
            Hitting Reply answers ${e.who} directly. This notification was sent automatically by the contact form on the Doot website.
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
