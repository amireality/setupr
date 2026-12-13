import { test } from "node:test";
import assert from "node:assert/strict";
import { assertEmailAccepted, htmlToText } from "./email-template.ts";

test("provider rejection must not be reported as email acceptance", () => {
  assert.throws(() => assertEmailAccepted({ error: { message: "Rejected" } }), /did not accept/);
});
test("accepted provider result succeeds", () => {
  assert.doesNotThrow(() => assertEmailAccepted({ error: null }));
});
test("plain-text recipients retain actionable HTTPS URLs", () => {
  assert.equal(htmlToText('<p><a href="https://setupr.com/store/dashboard">View order</a></p>'), 'View order (https://setupr.com/store/dashboard)');
});
test("plain-text recipients do not receive hidden preview duplication", () => {
  assert.equal(htmlToText('<span style="display:none !important;">Preview</span><p>Visible &amp; &#039;quoted&#039;</p>'), "Visible & 'quoted'");
});
