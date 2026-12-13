import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "./intakeValidation.ts";

const validContact = {
  fullName: "Setupr Flow Check",
  email: "setupr-flow-check@example.com",
  phone: "+1 (555) 019-2834",
  city: "New York",
};

describe("intake contact validation", () => {
  it("accepts the formatted phone number shown in the field placeholder", () => {
    assert.equal(contactSchema.safeParse(validContact).success, true);
  });

  it("rejects phone numbers longer than the backend allows", () => {
    const result = contactSchema.safeParse({
      ...validContact,
      phone: "+1 (555) 019-2834 extension 12345678901234567890",
    });

    assert.equal(result.success, false);
  });
});
