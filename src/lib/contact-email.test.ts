// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { buildContactEmail } from "./contact-email.ts";

const evil = { name: 'Eve <img src=x onerror=alert(1)>\r\nBcc: x@y.z', phone: "+91 98765 43210", email: "eve@example.com", message: "<script>alert(1)</script>\nline two" };

test("visitor input is escaped in HTML and kept out of headers", () => {
  const { subject, html, text } = buildContactEmail(evil, new Date("2026-12-06T14:37:00Z"));
  assert.ok(!html.includes("<script>") && !html.includes("<img src=x"));
  assert.ok(html.includes("&lt;script&gt;") && html.includes("line two"));
  assert.ok(!/[\r\n]/.test(subject)); // no header injection via the name
  assert.ok(text.includes("6 Dec 2026") && text.includes("IST")); // IST timestamp
});
