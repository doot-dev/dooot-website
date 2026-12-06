// Run: npm test  (Node's built-in runner, strips TS types natively)
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseContact } from "./contact.ts";

const form = (o: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) f.set(k, v);
  return f;
};

test("valid submission has no errors and trims values", () => {
  const { values, errors } = parseContact(form({ name: " Asha ", phone: "+91 98765 43210", email: "a@b.in", message: "Hi" }));
  assert.deepEqual(errors, {});
  assert.equal(values.name, "Asha");
});

test("phone and email are required", () => {
  const { errors } = parseContact(form({}));
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.equal(errors.name, undefined);
});

test("rejects malformed phone and email", () => {
  const { errors } = parseContact(form({ phone: "call me", email: "nope@", message: "" }));
  assert.ok(errors.phone);
  assert.ok(errors.email);
});
